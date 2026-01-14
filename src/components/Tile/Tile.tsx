import type { Tile as TileType } from '../../types';
import styles from './Tile.module.css';

interface TileProps {
  tile: TileType;
  onDelete: (id: string) => void;
}

export function Tile({ tile, onDelete }: TileProps) {
  const handleClick = () => {
    window.open(tile.url, '_blank', 'noopener,noreferrer');
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`Delete "${tile.title}"?`)) {
      onDelete(tile.id);
    }
  };

  return (
    <div className={styles.tile} onClick={handleClick}>
      <button
        className={styles.deleteButton}
        onClick={handleDelete}
        aria-label={`Delete ${tile.title}`}
      >
        ×
      </button>
      <div className={styles.iconContainer}>
        <img
          src={tile.faviconUrl}
          alt={`${tile.title} icon`}
          className={styles.icon}
          onError={(e) => {
            // Fallback to default icon if image fails to load
            e.currentTarget.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="75" font-size="80">🌐</text></svg>';
          }}
        />
      </div>
      <div className={styles.title}>{tile.title}</div>
    </div>
  );
}
