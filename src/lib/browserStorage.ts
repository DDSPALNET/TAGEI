export interface BrowserSubmissionRecord {
  id: string;
  formName: string;
  subject: string;
  fields: Record<string, string>;
  createdAt: string;
  deliveryStatus: 'browser-saved' | 'email-delivered' | 'browser-saved-only';
}

export interface SavedReadingItem {
  id: string;
  type: 'article' | 'chapter';
  title: string;
  subtitle: string;
  to: string;
  savedAt: string;
}

const SUBMISSIONS_KEY = 'tagei_browser_submissions_v1';
const BOOKMARKS_KEY = 'tagei_saved_reading_v1';

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function notifyStorageChange() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('tagei-browser-storage-change'));
  }
}

export function getBrowserSubmissions(): BrowserSubmissionRecord[] {
  if (typeof window === 'undefined') return [];
  return safeParse<BrowserSubmissionRecord[]>(
    window.localStorage.getItem(SUBMISSIONS_KEY),
    []
  );
}

export function saveBrowserSubmission(
  record: Omit<BrowserSubmissionRecord, 'id' | 'createdAt'>
): BrowserSubmissionRecord {
  const entry: BrowserSubmissionRecord = {
    ...record,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    const existing = getBrowserSubmissions();
    const updated = [entry, ...existing].slice(0, 50);
    window.localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(updated));
    notifyStorageChange();
  }

  return entry;
}

export function deleteBrowserSubmission(id: string): void {
  if (typeof window === 'undefined') return;
  const updated = getBrowserSubmissions().filter((item) => item.id !== id);
  window.localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(updated));
  notifyStorageChange();
}

export function clearBrowserSubmissions(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(SUBMISSIONS_KEY);
  notifyStorageChange();
}

export function getSavedReadingItems(): SavedReadingItem[] {
  if (typeof window === 'undefined') return [];
  return safeParse<SavedReadingItem[]>(window.localStorage.getItem(BOOKMARKS_KEY), []);
}

export function isReadingItemSaved(id: string): boolean {
  return getSavedReadingItems().some((item) => item.id === id);
}

export function toggleSavedReadingItem(item: Omit<SavedReadingItem, 'savedAt'>): boolean {
  if (typeof window === 'undefined') return false;
  const current = getSavedReadingItems();
  const exists = current.some((entry) => entry.id === item.id);
  const updated = exists
    ? current.filter((entry) => entry.id !== item.id)
    : [{ ...item, savedAt: new Date().toISOString() }, ...current];

  window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(updated));
  notifyStorageChange();
  return !exists;
}
