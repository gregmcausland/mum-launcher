import { useState, useCallback, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Tile } from '../types';
import { fetchFavicon } from '../services/faviconService';
import { getTiles, setTiles as saveTiles } from '../utils/storage';

export function useTiles() {
  const [tiles, setTiles] = useState<Tile[]>([]);
  const [loading, setLoading] = useState(true);

  // Load tiles from localStorage on mount
  useEffect(() => {
    const loadedTiles = getTiles();
    setTiles(loadedTiles);
    setLoading(false);
  }, []);

  // Save tiles to localStorage whenever they change
  useEffect(() => {
    if (!loading) {
      saveTiles(tiles);
    }
  }, [tiles, loading]);

  const addTile = useCallback(async (url: string, title: string) => {
    try {
      const faviconUrl = await fetchFavicon(url);
      const newTile: Tile = {
        id: uuidv4(),
        url,
        title,
        faviconUrl,
        order: tiles.length,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      setTiles((prev) => [...prev, newTile]);
    } catch (error) {
      console.error('Error adding tile:', error);
      throw error;
    }
  }, [tiles.length]);

  const updateTile = useCallback((id: string, updates: Partial<Tile>) => {
    setTiles((prev) =>
      prev.map((tile) =>
        tile.id === id
          ? { ...tile, ...updates, updatedAt: Date.now() }
          : tile
      )
    );
  }, []);

  const deleteTile = useCallback((id: string) => {
    setTiles((prev) => {
      const filtered = prev.filter((tile) => tile.id !== id);
      // Reorder remaining tiles
      return filtered.map((tile, index) => ({ ...tile, order: index }));
    });
  }, []);

  const reorderTiles = useCallback((sourceIndex: number, destIndex: number) => {
    setTiles((prev) => {
      const result = Array.from(prev);
      const [removed] = result.splice(sourceIndex, 1);
      result.splice(destIndex, 0, removed);

      // Update order values
      return result.map((tile, index) => ({ ...tile, order: index }));
    });
  }, []);

  const clearAll = useCallback(() => {
    setTiles([]);
  }, []);

  return {
    tiles,
    loading,
    addTile,
    updateTile,
    deleteTile,
    reorderTiles,
    clearAll,
  };
}
