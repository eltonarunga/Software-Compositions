const DEFAULT_MAX_RECENT_DAYS = 180;

/**
 * Parses an ISO date string (YYYY-MM-DD) in local time to avoid UTC off-by-one shifts.
 */
export const parseLocalDate = (dateStr: string): Date | null => {
  if (!dateStr) return null;
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(n => !Number.isFinite(n))) {
    const fallback = new Date(dateStr);
    return Number.isNaN(fallback.getTime()) ? null : fallback;
  }
  const [year, month, day] = parts;
  const date = new Date(year, month - 1, day);
  return Number.isNaN(date.getTime()) ? null : date;
};

/**
 * Formats an ISO date string into a concise "Mon YYYY" label.
 */
export const formatProjectDate = (dateStr: string): string => {
  const date = parseLocalDate(dateStr);
  if (!date) return dateStr;
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
};

/**
 * Returns true if the project date is within the past `maxDays` days (excluding future dates).
 */
export const isRecentProject = (
  createdAtDate: string,
  maxDays: number = DEFAULT_MAX_RECENT_DAYS
): boolean => {
  const projectDate = parseLocalDate(createdAtDate);
  if (!projectDate) return false;
  const now = new Date();
  const diffMs = now.getTime() - projectDate.getTime();
  if (diffMs < 0) return false;
  const diffDays = diffMs / (1000 * 60 * 60 * 24);
  return diffDays <= maxDays;
};

/**
 * Extracts a clean display hostname from a URL (without leading "www.").
 */
export const getDomainFromUrl = (rawUrl: string): string => {
  try {
    const parsed = new URL(rawUrl);
    return parsed.hostname.replace(/^www\./i, '');
  } catch {
    return rawUrl;
  }
};

/**
 * Converts a display label into a safe lowercase DOM id slug.
 */
export const slugify = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/**
 * Copies text to the clipboard using the async Clipboard API with a legacy fallback.
 * Returns true only if the copy operation actually succeeded.
 */
export const copyTextToClipboard = async (text: string): Promise<boolean> => {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea fallback
    }
  }

  if (typeof document === 'undefined') return false;
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    const succeeded = document.execCommand('copy');
    document.body.removeChild(textarea);
    return succeeded;
  } catch {
    return false;
  }
};
