import { useState } from 'react';
import type { BackgroundType } from '../../types';
import styles from './BackgroundSelector.module.css';

interface BackgroundSelectorProps {
  backgroundType: BackgroundType;
  backgroundValue: string;
  onBackgroundChange: (type: BackgroundType, value: string) => Promise<boolean>;
}

const PRESET_COLORS = [
  '#1a1a1a',
  '#2c3e50',
  '#34495e',
  '#7f8c8d',
  '#95a5a6',
  '#e74c3c',
  '#3498db',
  '#2ecc71',
  '#f39c12',
  '#9b59b6',
];

export function BackgroundSelector({
  backgroundType,
  backgroundValue,
  onBackgroundChange,
}: BackgroundSelectorProps) {
  const [selectedType, setSelectedType] = useState<BackgroundType>(backgroundType);
  const [customColor, setCustomColor] = useState(
    backgroundType === 'color' ? backgroundValue : '#1a1a1a'
  );

  const handleTypeChange = (type: BackgroundType) => {
    setSelectedType(type);
    if (type === 'default') {
      onBackgroundChange('default', 'default');
    }
  };

  const handleColorSelect = async (color: string) => {
    setCustomColor(color);
    await onBackgroundChange('color', color);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Image must be under 5MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = event.target?.result as string;
      const success = await onBackgroundChange('custom', base64);
      if (!success) {
        alert('Failed to set background. Image may be too large.');
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className={styles.container}>
      <h3>Background</h3>

      <div className={styles.typeSelector}>
        <button
          className={selectedType === 'default' ? styles.active : ''}
          onClick={() => handleTypeChange('default')}
        >
          Default
        </button>
        <button
          className={selectedType === 'color' ? styles.active : ''}
          onClick={() => handleTypeChange('color')}
        >
          Color
        </button>
        <button
          className={selectedType === 'custom' ? styles.active : ''}
          onClick={() => handleTypeChange('custom')}
        >
          Custom Image
        </button>
      </div>

      {selectedType === 'color' && (
        <div className={styles.colorPicker}>
          <div className={styles.presetColors}>
            {PRESET_COLORS.map((color) => (
              <button
                key={color}
                className={styles.colorSwatch}
                style={{ backgroundColor: color }}
                onClick={() => handleColorSelect(color)}
                aria-label={`Select ${color}`}
              />
            ))}
          </div>
          <div className={styles.customColorInput}>
            <label htmlFor="custom-color">Custom Color:</label>
            <input
              id="custom-color"
              type="color"
              value={customColor}
              onChange={(e) => handleColorSelect(e.target.value)}
            />
          </div>
        </div>
      )}

      {selectedType === 'custom' && (
        <div className={styles.imageUpload}>
          <label htmlFor="background-image" className={styles.uploadButton}>
            Choose Image
          </label>
          <input
            id="background-image"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className={styles.fileInput}
          />
          <p className={styles.hint}>Max 5MB. JPG, PNG, or GIF.</p>
        </div>
      )}
    </div>
  );
}
