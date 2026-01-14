import { BackgroundSelector } from '../BackgroundSelector/BackgroundSelector';
import { exportData, importData, clearAllData } from '../../utils/storage';
import type { BackgroundType } from '../../types';
import styles from './SettingsPanel.module.css';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  backgroundType: BackgroundType;
  backgroundValue: string;
  onBackgroundChange: (type: BackgroundType, value: string) => Promise<boolean>;
  onClearAll: () => void;
}

export function SettingsPanel({
  isOpen,
  onClose,
  backgroundType,
  backgroundValue,
  onBackgroundChange,
  onClearAll,
}: SettingsPanelProps) {
  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mum-launcher-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        if (importData(content)) {
          alert('Data imported successfully! Reloading...');
          window.location.reload();
        } else {
          alert('Failed to import data. Please check the file format.');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const handleClearAll = () => {
    if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      clearAllData();
      onClearAll();
      alert('All data cleared! Reloading...');
      window.location.reload();
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.backdrop} onClick={handleBackdropClick}>
      <div className={styles.panel}>
        <div className={styles.header}>
          <h2>Settings</h2>
          <button className={styles.closeButton} onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <div className={styles.content}>
          <BackgroundSelector
            backgroundType={backgroundType}
            backgroundValue={backgroundValue}
            onBackgroundChange={onBackgroundChange}
          />

          <div className={styles.section}>
            <h3>Data Management</h3>
            <div className={styles.actions}>
              <button className={styles.actionButton} onClick={handleExport}>
                📥 Export Data
              </button>
              <button className={styles.actionButton} onClick={handleImport}>
                📤 Import Data
              </button>
              <button
                className={`${styles.actionButton} ${styles.dangerButton}`}
                onClick={handleClearAll}
              >
                🗑️ Clear All Data
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
