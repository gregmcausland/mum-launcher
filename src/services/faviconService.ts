import type { FaviconService } from '../types';
import { extractDomain } from '../utils/validation';

const DEFAULT_ICON = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="75" font-size="80">🌐</text></svg>';

export function getFaviconUrl(domain: string, service: FaviconService = 'google'): string {
  switch (service) {
    case 'google':
      return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
    case 'duckduckgo':
      return `https://icons.duckduckgo.com/ip3/${domain}.ico`;
    case 'clearbit':
      return `https://logo.clearbit.com/${domain}`;
    default:
      return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
  }
}

export async function fetchFavicon(
  url: string,
  services: FaviconService[] = ['google', 'duckduckgo', 'clearbit']
): Promise<string> {
  const domain = extractDomain(url);

  for (const service of services) {
    try {
      const faviconUrl = getFaviconUrl(domain, service);

      // Try to fetch the favicon to verify it exists
      await fetch(faviconUrl, {
        method: 'HEAD',
        mode: 'no-cors', // Avoid CORS issues
      });

      // With no-cors, we can't check response.ok, but if it doesn't throw, assume it worked
      return faviconUrl;
    } catch (error) {
      console.warn(`Failed to fetch favicon from ${service}:`, error);
      continue;
    }
  }

  // If all services fail, return default icon
  return DEFAULT_ICON;
}

export async function preloadFavicon(url: string): Promise<boolean> {
  try {
    const faviconUrl = await fetchFavicon(url);
    if (faviconUrl === DEFAULT_ICON) {
      return false;
    }

    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = faviconUrl;
    });
  } catch {
    return false;
  }
}
