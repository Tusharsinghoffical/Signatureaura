export const COMPARE_STORAGE_KEY = 'aura_compare_properties';
export const COMPARE_UPDATED_EVENT = 'aura_compare_updated';
export const MAX_COMPARE_ITEMS = 3;

export function getCompareSnapshot(): string {
  if (typeof window === 'undefined') return '[]';
  try {
    return localStorage.getItem(COMPARE_STORAGE_KEY) || '[]';
  } catch {
    return '[]';
  }
}

export function getComparePropertyIds(): string[] {
  try {
    const parsed = JSON.parse(getCompareSnapshot());
    return Array.isArray(parsed) ? parsed.slice(0, MAX_COMPARE_ITEMS).map(String) : [];
  } catch {
    return [];
  }
}

export function subscribeCompare(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('storage', callback);
  window.addEventListener(COMPARE_UPDATED_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(COMPARE_UPDATED_EVENT, callback);
  };
}

export function toggleComparePropertyId(id: string): { added: boolean; limitReached: boolean; ids: string[] } {
  if (typeof window === 'undefined') return { added: false, limitReached: false, ids: [] };
  const current = getComparePropertyIds();
  if (current.includes(id)) {
    const updated = current.filter((item) => item !== id);
    saveCompareIds(updated);
    return { added: false, limitReached: false, ids: updated };
  }
  if (current.length >= MAX_COMPARE_ITEMS) {
    return { added: false, limitReached: true, ids: current };
  }
  const updated = [...current, id];
  saveCompareIds(updated);
  return { added: true, limitReached: false, ids: updated };
}

export function removeComparePropertyId(id: string): void {
  if (typeof window === 'undefined') return;
  const updated = getComparePropertyIds().filter((item) => item !== id);
  saveCompareIds(updated);
}

export function clearCompareProperties(): void {
  if (typeof window === 'undefined') return;
  saveCompareIds([]);
}

function saveCompareIds(ids: string[]): void {
  try {
    localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(ids.slice(0, MAX_COMPARE_ITEMS)));
    window.dispatchEvent(new Event(COMPARE_UPDATED_EVENT));
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}
