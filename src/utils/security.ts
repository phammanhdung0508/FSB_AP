/**
 * Security utility functions
 */

/**
 * Checks if a URL is valid and safe to use.
 * Only allows http and https protocols.
 *
 * @param url The URL to check
 * @returns true if the URL is valid and safe
 */
export function isValidUrl(url: string): boolean {
  if (!url) return false;

  try {
    const parsed = new URL(url);
    return ['http:', 'https:'].includes(parsed.protocol);
  } catch (e) {
    return false;
  }
}

/**
 * Sanitizes a URL to ensure it's safe to use in href attributes.
 * Returns the URL if valid, otherwise returns an empty string (or '#' if specified).
 *
 * @param url The URL to sanitize
 * @param fallback The fallback value if URL is invalid (default: '')
 * @returns The sanitized URL or fallback
 */
export function sanitizeUrl(url: string, fallback: string = ''): string {
  if (isValidUrl(url)) {
    return url;
  }
  return fallback;
}
