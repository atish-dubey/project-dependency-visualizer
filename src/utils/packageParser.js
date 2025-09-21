export const parsePackageJson = (content) => {
  try {
    const packageData = typeof content === 'string' ? JSON.parse(content) : content;
    
    const dependencies = packageData.dependencies || {};
    const devDependencies = packageData.devDependencies || {};
    
    // Fixed: Changed from object spread {...} to array spread [...]
    const allDeps = [
      ...Object.entries(dependencies).map(([name, version]) => ({
        name,
        version: version.replace(/[\^~]/, ''),
        type: 'dependency',
        rawVersion: version
      })),
      ...Object.entries(devDependencies).map(([name, version]) => ({
        name,
        version: version.replace(/[\^~]/, ''),
        type: 'devDependency',
        rawVersion: version
      }))
    ];
    
    return {
      name: packageData.name || 'Project',
      version: packageData.version || '1.0.0',
      dependencies: allDeps
    };
  } catch (error) {
    throw new Error('Invalid package.json format');
  }
};

export const formatGraphData = (projectData, versionInfo) => {
  const nodes = [
    {
      id: 'root',
      name: projectData.name,
      val: 20,
      color: '#3b82f6',
      isRoot: true
    }
  ];
  
  const links = [];
  
  projectData.dependencies.forEach(dep => {
    const isOutdated = versionInfo[dep.name]?.isOutdated;
    nodes.push({
      id: dep.name,
      name: dep.name,
      val: 10,
      color: isOutdated ? '#ef4444' : '#10b981',
      type: dep.type,
      version: dep.version,
      latestVersion: versionInfo[dep.name]?.latest || dep.version,
      isOutdated
    });
    
    links.push({
      source: 'root',
      target: dep.name
    });
  });
  
  return { nodes, links };
};