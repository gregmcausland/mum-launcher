import { useState, useCallback, useEffect } from 'react';
import type { BackgroundType } from '../types';
import { getSettings, setSettings } from '../utils/storage';
import { validateImageSize } from '../utils/validation';

export function useBackground() {
  const [backgroundType, setBackgroundTypeState] = useState<BackgroundType>('default');
  const [backgroundValue, setBackgroundValueState] = useState<string>('default');

  // Load background settings on mount
  useEffect(() => {
    const settings = getSettings();
    setBackgroundTypeState(settings.backgroundType);
    setBackgroundValueState(settings.backgroundValue);
  }, []);

  const setBackground = useCallback(async (type: BackgroundType, value: string) => {
    // Validate image size if it's a custom image
    if (type === 'custom' && value.startsWith('data:image')) {
      if (!validateImageSize(value, 5)) {
        alert('Image is too large. Please choose an image under 5MB.');
        return false;
      }
    }

    setBackgroundTypeState(type);
    setBackgroundValueState(value);

    const settings = getSettings();
    setSettings({
      ...settings,
      backgroundType: type,
      backgroundValue: value,
    });

    return true;
  }, []);

  const resetBackground = useCallback(() => {
    setBackground('default', 'default');
  }, [setBackground]);

  return {
    backgroundType,
    backgroundValue,
    setBackground,
    resetBackground,
  };
}
