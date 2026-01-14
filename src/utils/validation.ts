export function isValidUrl(urlString: string): boolean {
  try {
    // Try to add https:// if no protocol is specified
    const urlToTest = urlString.startsWith('http://') || urlString.startsWith('https://')
      ? urlString
      : `https://${urlString}`;

    const url = new URL(urlToTest);

    // Check that it has a valid hostname
    return url.hostname.length > 0 && url.hostname.includes('.');
  } catch {
    return false;
  }
}

export function normalizeUrl(urlString: string): string {
  // Remove whitespace
  const trimmed = urlString.trim();

  // Add https:// if no protocol specified
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
    return `https://${trimmed}`;
  }

  return trimmed;
}

export function extractDomain(url: string): string {
  try {
    const normalizedUrl = normalizeUrl(url);
    const urlObj = new URL(normalizedUrl);
    return urlObj.hostname;
  } catch {
    // Fallback: try to extract domain from string
    const match = url.match(/(?:https?:\/\/)?(?:www\.)?([^\/\s]+)/);
    return match ? match[1] : url;
  }
}

export function validateImageSize(base64String: string, maxSizeMB: number = 5): boolean {
  // Calculate size in MB
  const sizeInBytes = (base64String.length * 3) / 4;
  const sizeInMB = sizeInBytes / (1024 * 1024);

  return sizeInMB <= maxSizeMB;
}
