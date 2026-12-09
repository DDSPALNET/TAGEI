import { useEffect, useState } from 'react';
import { Bookmark } from 'lucide-react';
import {
  isReadingItemSaved,
  toggleSavedReadingItem,
  type SavedReadingItem,
} from '../lib/browserStorage';

export function BookmarkButton({
  item,
  compact = false,
}: {
  item: Omit<SavedReadingItem, 'savedAt'>;
  compact?: boolean;
}) {
  const [saved, setSaved] = useState(() => isReadingItemSaved(item.id));

  useEffect(() => {
    const sync = () => setSaved(isReadingItemSaved(item.id));
    window.addEventListener('tagei-browser-storage-change', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('tagei-browser-storage-change', sync);
      window.removeEventListener('storage', sync);
    };
  }, [item.id]);

  return (
    <button
      type="button"
      onClick={() => setSaved(toggleSavedReadingItem(item))}
      aria-pressed={saved}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-sm border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
        saved
          ? 'bg-[#006400] text-white border-[#006400]'
          : 'bg-white text-[#222222] border-neutral-300 hover:border-[#006400]'
      }`}
    >
      <Bookmark
        className={`w-3.5 h-3.5 ${saved ? 'fill-current text-[#D4AF37]' : ''}`}
        aria-hidden="true"
      />
      <span>{compact ? (saved ? 'Saved' : 'Save') : saved ? 'Saved in Browser' : 'Save to Reading List'}</span>
    </button>
  );
}
