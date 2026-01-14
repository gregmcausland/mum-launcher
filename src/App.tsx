import { useState } from 'react';
import { TileGrid } from './components/TileGrid/TileGrid';
import { TileEditor } from './components/TileEditor/TileEditor';
import { AddTileButton } from './components/AddTileButton/AddTileButton';
import { ThemeToggle } from './components/ThemeToggle/ThemeToggle';
import { SettingsPanel } from './components/SettingsPanel/SettingsPanel';
import { useTiles } from './hooks/useTiles';
import { useBackground } from './hooks/useBackground';
import './styles/themes.css';
import './styles/global.css';
import './App.css';

function App() {
  const { tiles, loading, addTile, deleteTile, clearAll } = useTiles();
  const { backgroundType, backgroundValue, setBackground } = useBackground();
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const handleAddTile = async (url: string, title: string) => {
    await addTile(url, title);
  };

  const getBackgroundStyle = () => {
    if (backgroundType === 'color') {
      return { backgroundColor: backgroundValue };
    }

    if (backgroundType === 'custom' && backgroundValue) {
      return {
        backgroundImage: `url(${backgroundValue})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
      };
    }

    return {};
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loader">Loading...</div>
      </div>
    );
  }

  return (
    <div className="app" style={getBackgroundStyle()}>
      <div className="app-overlay">
        <ThemeToggle />

        <button
          className="settings-button"
          onClick={() => setIsSettingsOpen(true)}
          aria-label="Open settings"
          title="Settings"
        >
          ⚙️
        </button>

        <TileGrid
          tiles={tiles}
          onDeleteTile={deleteTile}
          onAddClick={() => setIsEditorOpen(true)}
        />

        {tiles.length > 0 && (
          <AddTileButton onClick={() => setIsEditorOpen(true)} />
        )}

        <TileEditor
          isOpen={isEditorOpen}
          onClose={() => setIsEditorOpen(false)}
          onSave={handleAddTile}
        />

        <SettingsPanel
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          backgroundType={backgroundType}
          backgroundValue={backgroundValue}
          onBackgroundChange={setBackground}
          onClearAll={clearAll}
        />
      </div>
    </div>
  );
}

export default App;
