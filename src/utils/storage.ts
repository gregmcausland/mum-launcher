import type { StorageSchema, Tile, AppSettings } from '../types';

const STORAGE_KEY = 'mum-launcher';
const STORAGE_VERSION = '1.0.0';

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'dark',
  backgroundType: 'default',
  backgroundValue: 'default',
  gridColumns: 6,
};

export function getStorageData(): StorageSchema {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return {
        version: STORAGE_VERSION,
        tiles: [],
        settings: DEFAULT_SETTINGS,
      };
    }

    const data = JSON.parse(stored) as StorageSchema;

    // Migrate if needed
    if (data.version !== STORAGE_VERSION) {
      return migrateStorage(data);
    }

    return data;
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return {
      version: STORAGE_VERSION,
      tiles: [],
      settings: DEFAULT_SETTINGS,
    };
  }
}

export function setStorageData(data: StorageSchema): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error writing to localStorage:', error);
    // Handle quota exceeded error
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      alert('Storage quota exceeded. Please clear some data or reduce background image size.');
    }
  }
}

export function getTiles(): Tile[] {
  return getStorageData().tiles;
}

export function setTiles(tiles: Tile[]): void {
  const data = getStorageData();
  data.tiles = tiles;
  setStorageData(data);
}

export function getSettings(): AppSettings {
  return getStorageData().settings;
}

export function setSettings(settings: AppSettings): void {
  const data = getStorageData();
  data.settings = settings;
  setStorageData(data);
}

export function exportData(): string {
  const data = getStorageData();
  return JSON.stringify(data, null, 2);
}

export function importData(jsonString: string): boolean {
  try {
    const data = JSON.parse(jsonString) as StorageSchema;

    // Validate structure
    if (!data.tiles || !Array.isArray(data.tiles)) {
      throw new Error('Invalid data structure: missing tiles array');
    }

    if (!data.settings || typeof data.settings !== 'object') {
      throw new Error('Invalid data structure: missing settings object');
    }

    // Set version if missing
    if (!data.version) {
      data.version = STORAGE_VERSION;
    }

    setStorageData(data);
    return true;
  } catch (error) {
    console.error('Error importing data:', error);
    return false;
  }
}

export function clearAllData(): void {
  localStorage.removeItem(STORAGE_KEY);
}

function migrateStorage(data: StorageSchema): StorageSchema {
  // Future migration logic when schema changes
  // For now, just update version
  return {
    ...data,
    version: STORAGE_VERSION,
  };
}
