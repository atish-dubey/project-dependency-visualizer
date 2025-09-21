import React, { useCallback, useRef, useState, useEffect } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { useTheme } from '../contexts/ThemeContext';
import { FaSearchPlus, FaSearchMinus, FaExpand, FaCompress } from 'react-icons/fa';

const DependencyGraph = ({ graphData, onNodeClick }) => {
  const { isDark } = useTheme();
  const graphRef = useRef();
  const [hoveredNode, setHoveredNode] = useState(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const [graphZoom, setGraphZoom] = useState(1);
  const [showLabels, setShowLabels] = useState(true);

  // Auto-resize graph
  useEffect(() => {
    const handleResize = () => {
      const container = document.getElementById('graph-container');
      if (container) {
        setDimensions({
          width: container.offsetWidth,
          height: 600
        });
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Center graph on mount
  useEffect(() => {
    if (graphRef.current && graphData.nodes.length > 0) {
      setTimeout(() => {
        graphRef.current.zoomToFit(400, 50);
      }, 500);
    }
  }, [graphData]);

  const handleNodeClick = useCallback((node) => {
    if (node.id !== 'root') {
      onNodeClick(node);
    }
  }, [onNodeClick]);

  const handleNodeHover = useCallback((node) => {
    setHoveredNode(node);
    document.body.style.cursor = node ? 'pointer' : 'default';
  }, []);

  const handleZoomIn = () => {
    if (graphRef.current) {
      const currentZoom = graphRef.current.zoom();
      graphRef.current.zoom(currentZoom * 1.2, 300);
      setGraphZoom(currentZoom * 1.2);
    }
  };

  const handleZoomOut = () => {
    if (graphRef.current) {
      const currentZoom = graphRef.current.zoom();
      graphRef.current.zoom(currentZoom * 0.8, 300);
      setGraphZoom(currentZoom * 0.8);
    }
  };

  const handleFitToScreen = () => {
    if (graphRef.current) {
      graphRef.current.zoomToFit(400, 50);
      setGraphZoom(1);
    }
  };

  const handleCenterGraph = () => {
    if (graphRef.current) {
      graphRef.current.centerAt(0, 0, 400);
    }
  };

  const nodeCanvasObject = useCallback((node, ctx, globalScale) => {
    const label = node.name;
    const fontSize = node.isRoot ? 16/globalScale : 14/globalScale;
    const nodeSize = node.isRoot ? 12 : 8;
    
    // Draw node circle with better styling
    ctx.beginPath();
    ctx.arc(node.x, node.y, nodeSize, 0, 2 * Math.PI, false);
    
    // Add gradient or glow effect for hovered node
    if (node === hoveredNode) {
      // Glow effect
      ctx.shadowColor = node.color;
      ctx.shadowBlur = 20;
      ctx.fillStyle = node.color;
      ctx.fill();
      ctx.shadowBlur = 0;
      
      // Outer ring
      ctx.beginPath();
      ctx.arc(node.x, node.y, nodeSize + 3, 0, 2 * Math.PI, false);
      ctx.strokeStyle = node.color;
      ctx.lineWidth = 2/globalScale;
      ctx.stroke();
    } else {
      ctx.fillStyle = node.color;
      ctx.fill();
    }
    
    // Add border to all nodes
    ctx.beginPath();
    ctx.arc(node.x, node.y, nodeSize, 0, 2 * Math.PI, false);
    ctx.strokeStyle = isDark ? '#374151' : '#e5e7eb';
    ctx.lineWidth = 1/globalScale;
    ctx.stroke();
    
    // Draw label with better positioning and background
    if (showLabels || node === hoveredNode || node.isRoot) {
      ctx.font = `${fontSize}px Inter, system-ui, -apple-system, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      // Text background for better readability
      const textWidth = ctx.measureText(label).width;
      const padding = 4/globalScale;
      const textY = node.y + nodeSize + 20/globalScale;
      
      // Background rectangle
      ctx.fillStyle = isDark ? 'rgba(31, 41, 55, 0.9)' : 'rgba(255, 255, 255, 0.9)';
      ctx.fillRect(
        node.x - textWidth/2 - padding, 
        textY - fontSize/2 - padding/2,
        textWidth + padding*2,
        fontSize + padding
      );
      
      // Text
      ctx.fillStyle = isDark ? '#f3f4f6' : '#1f2937';
      ctx.fillText(label, node.x, textY);
    }
    
    // Draw warning badge for outdated packages
    if (node.isOutdated) {
      const badgeX = node.x + nodeSize * 0.7;
      const badgeY = node.y - nodeSize * 0.7;
      
      // Badge background
      ctx.beginPath();
      ctx.arc(badgeX, badgeY, 5/globalScale, 0, 2 * Math.PI);
      ctx.fillStyle = '#ef4444';
      ctx.fill();
      ctx.strokeStyle = isDark ? '#1f2937' : '#ffffff';
      ctx.lineWidth = 1/globalScale;
      ctx.stroke();
      
      // Exclamation mark
      ctx.fillStyle = '#ffffff';
      ctx.font = `${8/globalScale}px Inter, system-ui, -apple-system, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('!', badgeX, badgeY);
    }
  }, [isDark, hoveredNode, showLabels]);

  // Custom force configuration for better layout
  const forceConfig = {
    nodes: graphData.nodes,
    links: graphData.links
  };

  return (
    <div className="card relative">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">
          Dependency Graph
        </h2>
        
        {/* Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowLabels(!showLabels)}
            className={`px-3 py-1 text-sm font-medium rounded-lg transition-colors ${
              showLabels 
                ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400'
            }`}
          >
            {showLabels ? 'Hide Labels' : 'Show Labels'}
          </button>
          
          <div className="flex items-center space-x-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
            <button
              onClick={handleZoomOut}
              className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors"
              title="Zoom Out"
            >
              <FaSearchMinus className="text-gray-600 dark:text-gray-400" />
            </button>
            <button
              onClick={handleZoomIn}
              className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors"
              title="Zoom In"
            >
              <FaSearchPlus className="text-gray-600 dark:text-gray-400" />
            </button>
            <button
              onClick={handleFitToScreen}
              className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors"
              title="Fit to Screen"
            >
              <FaExpand className="text-gray-600 dark:text-gray-400" />
            </button>
            <button
              onClick={handleCenterGraph}
              className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors"
              title="Center Graph"
            >
              <FaCompress className="text-gray-600 dark:text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Graph Container */}
      <div 
        id="graph-container"
        className="rounded-xl overflow-hidden border-2 border-gray-200 dark:border-gray-700 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900"
      >
        <ForceGraph2D
          ref={graphRef}
          graphData={forceConfig}
          nodeCanvasObject={nodeCanvasObject}
          nodeCanvasObjectMode={() => 'replace'}
          onNodeClick={handleNodeClick}
          onNodeHover={handleNodeHover}
          backgroundColor={isDark ? '#1a202c' : '#ffffff'}
          linkColor={() => isDark ? '#4a5568' : '#cbd5e1'}
          linkWidth={2}
          linkOpacity={0.3}
          linkDirectionalParticles={1}
          linkDirectionalParticleSpeed={0.002}
          linkDirectionalParticleWidth={2}
          linkDirectionalParticleColor={() => isDark ? '#60a5fa' : '#3b82f6'}
          width={dimensions.width}
          height={dimensions.height}
          nodeRelSize={1}
          enableNodeDrag={true}
          enablePanInteraction={true}
          enableZoomInteraction={true}
          minZoom={0.1}
          maxZoom={10}
          d3AlphaDecay={0.02}
          d3VelocityDecay={0.3}
          cooldownTime={3000}
          onEngineStop={() => graphRef.current && graphRef.current.zoomToFit(400, 100)}
          dagMode={'radialout'}
          dagLevelDistance={100}
          d3Force={{
            charge: {
              strength: -300,
              distanceMax: 300
            },
            link: {
              distance: 120
            },
            collide: {
              radius: 35,
              strength: 1
            },
            center: {
              x: 0,
              y: 0
            }
          }}
        />
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-blue-500 rounded-full border border-gray-300"></div>
          <span className="text-gray-600 dark:text-gray-400">Root Project</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-500 rounded-full border border-gray-300"></div>
          <span className="text-gray-600 dark:text-gray-400">Up to date</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-red-500 rounded-full border border-gray-300 relative">
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
          </div>
          <span className="text-gray-600 dark:text-gray-400">Outdated (update available)</span>
        </div>
      </div>

      {/* Hover Info */}
      {hoveredNode && hoveredNode.id !== 'root' && (
        <div className="absolute top-20 right-4 bg-white dark:bg-gray-800 rounded-lg shadow-xl p-3 max-w-xs z-10 border border-gray-200 dark:border-gray-700">
          <div className="text-sm space-y-1">
            <p className="font-semibold text-gray-800 dark:text-white">{hoveredNode.name}</p>
            <p className="text-gray-600 dark:text-gray-400">
              Version: {hoveredNode.version}
            </p>
            {hoveredNode.isOutdated && (
              <p className="text-red-600 dark:text-red-400">
                Latest: {hoveredNode.latestVersion}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DependencyGraph;