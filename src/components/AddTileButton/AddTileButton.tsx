import styles from './AddTileButton.module.css';

interface AddTileButtonProps {
  onClick: () => void;
}

export function AddTileButton({ onClick }: AddTileButtonProps) {
  return (
    <button
      className={styles.addButton}
      onClick={onClick}
      aria-label="Add new tile"
    >
      <span className={styles.icon}>+</span>
    </button>
  );
}
