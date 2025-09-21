# Project Dependency Visualizer

A modern, responsive web application for visualizing and analyzing project dependencies from package.json files.

## 🚀 Live Demo

[**Generate QR From Here**](https://project-dependency-visualizer.vercel.app/)

## Features

- 📊 **Interactive Dependency Graph** - Visualize all dependencies in an interactive network graph
- 🔍 **Outdated Package Detection** - Automatically checks and highlights outdated packages
- 🎨 **Theme Support** - Beautiful light and dark themes
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile devices
- 🔎 **Search & Filter** - Quickly find specific dependencies
- 📋 **Table View** - Sortable table with detailed dependency information
- ⚡ **Fast & Modern** - Built with Vite for lightning-fast development

## Tech Stack

- React.js
- Vite
- TailwindCSS
- react-force-graph-2d
- axios

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/atish-dubey/project-dependency-visualizer.git
cd project-dependency-visualizer
```

2. **Install dependencies**
```bash
pnpm install
# or
npm install
```

3. **Start development server**
```bash
pnpm run dev
# or
npm run dev
```

4. **Open in browser**
Navigate to `http://localhost:5173` to view the application.


## Usage
- Upload a package.json file - Click "Upload File" or "Paste JSON" to input your package.json
- Explore the visualization - Interact with the graph to see dependencies
- Check for updates - Red nodes indicate outdated packages
- Search dependencies - Use the search bar to filter specific packages
- View details - Click on nodes or check the table for detailed information

## Key Features Implemented
```bash
✅ Fully responsive design
✅ Upload/paste package.json functionality
✅ Interactive dependency graph visualization
✅ Outdated dependency detection
✅ Light/Dark theme support
✅ Table view with sorting
✅ Search functionality
✅ Modern, user-friendly UI
✅ Ready for Vercel deployment
✅ TailwindCSS styling
✅ About/Help section for non-coders
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.