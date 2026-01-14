import { useState, useEffect } from 'react';
import { isValidUrl, normalizeUrl } from '../../utils/validation';
import { getFaviconUrl } from '../../services/faviconService';
import { extractDomain } from '../../utils/validation';
import styles from './TileEditor.module.css';

interface TileEditorProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (url: string, title: string) => Promise<void>;
}

export function TileEditor({ isOpen, onClose, onSave }: TileEditorProps) {
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [urlError, setUrlError] = useState('');
  const [loading, setLoading] = useState(false);
  const [faviconPreview, setFaviconPreview] = useState('');

  useEffect(() => {
    if (!isOpen) {
      // Reset form when modal closes
      setUrl('');
      setTitle('');
      setUrlError('');
      setFaviconPreview('');
    }
  }, [isOpen]);

  useEffect(() => {
    // Update favicon preview when URL changes
    if (url && isValidUrl(url)) {
      const domain = extractDomain(url);
      const faviconUrl = getFaviconUrl(domain, 'google');
      setFaviconPreview(faviconUrl);
    } else {
      setFaviconPreview('');
    }
  }, [url]);

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setUrl(value);

    if (value && !isValidUrl(value)) {
      setUrlError('Please enter a valid URL');
    } else {
      setUrlError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!url.trim()) {
      setUrlError('URL is required');
      return;
    }

    if (!isValidUrl(url)) {
      setUrlError('Please enter a valid URL');
      return;
    }

    if (!title.trim()) {
      setUrlError('Title is required');
      return;
    }

    setLoading(true);

    try {
      const normalizedUrl = normalizeUrl(url);
      await onSave(normalizedUrl, title.trim());
      onClose();
    } catch (error) {
      console.error('Error saving tile:', error);
      setUrlError('Failed to save tile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (!loading) {
      onClose();
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.backdrop} onClick={handleBackdropClick}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2>Add New Tile</h2>
          <button
            className={styles.closeButton}
            onClick={handleClose}
            disabled={loading}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="url">Website URL</label>
            <input
              id="url"
              type="text"
              placeholder="https://example.com"
              value={url}
              onChange={handleUrlChange}
              className={urlError ? styles.inputError : ''}
              disabled={loading}
              autoFocus
            />
            {urlError && <span className={styles.error}>{urlError}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="title">Title</label>
            <input
              id="title"
              type="text"
              placeholder="My Favorite Site"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={loading}
            />
          </div>

          {faviconPreview && (
            <div className={styles.preview}>
              <span>Icon Preview:</span>
              <img src={faviconPreview} alt="Favicon preview" />
            </div>
          )}

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={handleClose}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={styles.saveButton}
              disabled={loading || !!urlError || !url.trim() || !title.trim()}
            >
              {loading ? 'Adding...' : 'Add Tile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
