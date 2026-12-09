import { useEffect, useState } from 'react';

export function useBrowserDraft<T extends Record<string, string>>(
  storageKey: string,
  initialValues: T
) {
  const fullKey = `tagei_draft_${storageKey}`;

  const [values, setValues] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValues;
    try {
      const raw = window.localStorage.getItem(fullKey);
      if (!raw) return initialValues;
      return { ...initialValues, ...(JSON.parse(raw) as Partial<T>) };
    } catch {
      return initialValues;
    }
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const hasAnyValue = Object.values(values).some((v) => v.trim().length > 0);
      if (hasAnyValue) {
        window.localStorage.setItem(fullKey, JSON.stringify(values));
      } else {
        window.localStorage.removeItem(fullKey);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [fullKey, values]);

  const setField = (key: keyof T, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const resetDraft = () => {
    setValues(initialValues);
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(fullKey);
    }
  };

  return { values, setField, resetDraft };
}
