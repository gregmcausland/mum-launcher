export interface Tile {
  id: string;
  url: string;
  title: string;
  faviconUrl: string;
  order: number;
  createdAt: number;
  updatedAt: number;
}

export interface AppSettings {
  theme: 'light' | 'dark';
  backgroundType: 'default' | 'custom' | 'color';
  backgroundValue: string;
  gridColumns: number;
}

export interface StorageSchema {
  tiles: Tile[];
  settings: AppSettings;
  version: string;
}

export type FaviconService = 'google' | 'duckduckgo' | 'clearbit';

export type Theme = 'light' | 'dark';

export type BackgroundType = 'default' | 'custom' | 'color';
