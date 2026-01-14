# Mum Launcher 🚀

A customizable browser homepage launcher that displays a grid of your favorite websites with beautiful icons, dark/light mode, and custom backgrounds.

## Features

- 🎨 **Customizable Tiles** - Add, edit, and remove website tiles with ease
- 🌓 **Dark/Light Mode** - Toggle between themes with system preference detection
- 🖼️ **Custom Backgrounds** - Set solid colors or custom images as your background
- 💾 **Local Storage** - All data persists in your browser
- 📱 **Responsive Design** - Works beautifully on desktop, tablet, and mobile
- 🔍 **Automatic Favicons** - Automatically fetches website icons
- 📥 **Export/Import** - Backup and restore your configuration
- ⚡ **Fast & Lightweight** - Built with React + Vite for optimal performance

## Live Demo

Visit the live app at: [https://gregmcausland.github.io/mum-launcher/](https://gregmcausland.github.io/mum-launcher/)

## Getting Started

### Prerequisites

- Node.js 20 or higher
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/gregmcausland/mum-launcher.git
   cd mum-launcher
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## Usage

### Adding a Tile

1. Click the **+** button in the bottom right corner (or the "Add Your First Tile" button if this is your first tile)
2. Enter the website URL (e.g., `github.com` or `https://github.com`)
3. Enter a title for the tile
4. Click "Add Tile"

### Deleting a Tile

1. Hover over the tile you want to delete
2. Click the **×** button that appears in the top right corner
3. Confirm the deletion

### Changing the Theme

Click the sun/moon icon in the top right corner to toggle between light and dark mode.

### Customizing the Background

1. Click the gear icon (⚙️) in the top left corner to open settings
2. Under "Background", select your preferred type:
   - **Default** - Clean, theme-appropriate background
   - **Color** - Choose from preset colors or pick a custom color
   - **Custom Image** - Upload your own background image (max 5MB)

### Exporting/Importing Data

**To Export:**
1. Click the gear icon (⚙️) to open settings
2. Click "Export Data"
3. A JSON file will download with your configuration

**To Import:**
1. Click the gear icon (⚙️) to open settings
2. Click "Import Data"
3. Select your previously exported JSON file
4. The page will reload with your imported configuration

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

To preview the production build locally:
```bash
npm run preview
```

## Deployment

The app is configured to deploy automatically to GitHub Pages when you push to the `main` branch.

### Manual Deployment

If you need to deploy manually:

1. Ensure your repository has GitHub Pages enabled
2. Push your changes to the `main` branch
3. GitHub Actions will automatically build and deploy the app

## Project Structure

```
mum-launcher/
├── src/
│   ├── components/       # React components
│   ├── hooks/           # Custom React hooks
│   ├── services/        # Favicon fetching service
│   ├── types/           # TypeScript type definitions
│   ├── utils/           # Utility functions (storage, validation)
│   ├── styles/          # Global CSS and theme definitions
│   └── App.tsx          # Main app component
├── public/              # Static assets
├── .github/
│   └── workflows/       # GitHub Actions workflows
└── vite.config.ts       # Vite configuration
```

## Technologies Used

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS Modules** - Component-scoped styling
- **localStorage** - Data persistence
- **GitHub Pages** - Hosting

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Acknowledgments

- Favicon services provided by Google, DuckDuckGo, and Clearbit
- Built with [Vite](https://vitejs.dev/)
- Deployed on [GitHub Pages](https://pages.github.com/)
