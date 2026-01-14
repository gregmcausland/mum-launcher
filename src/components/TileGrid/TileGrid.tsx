import type { Tile as TileType } from '../../types';
import { Tile } from '../Tile/Tile';
import styles from './TileGrid.module.css';

interface TileGridProps {
  tiles: TileType[];
  onDeleteTile: (id: string) => void;
  onAddClick: () => void;
}

export function TileGrid({ tiles, onDeleteTile, onAddClick }: TileGridProps) {
  const sortedTiles = [...tiles].sort((a, b) => a.order - b.order);

  if (tiles.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>🚀</div>
        <h2>Welcome to Mum Launcher!</h2>
        <p>Get started by adding your favorite websites</p>
        <button className={styles.emptyAddButton} onClick={onAddClick}>
          Add Your First Tile
        </button>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {sortedTiles.map((tile) => (
        <Tile key={tile.id} tile={tile} onDelete={onDeleteTile} />
      ))}
    </div>
  );
}
