import { useEffect, useState } from 'react';
import { Trash2, Download, ChevronDown, HardDrive } from 'lucide-react';
import {
  clearBrowserSubmissions,
  deleteBrowserSubmission,
  getBrowserSubmissions,
  type BrowserSubmissionRecord,
} from '../lib/browserStorage';

export function BrowserSubmissionsPanel({
  filterFormName,
}: {
  filterFormName?: string;
}) {
  const [records, setRecords] = useState<BrowserSubmissionRecord[]>(() =>
    getBrowserSubmissions()
  );
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const sync = () => setRecords(getBrowserSubmissions());
    window.addEventListener('tagei-browser-storage-change', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('tagei-browser-storage-change', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const visible = filterFormName
    ? records.filter((r) => r.formName === filterFormName)
    : records;

  if (visible.length === 0) return null;

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(visible, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tagei-browser-submissions.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white border border-neutral-200 rounded-sm overflow-hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F7F9F6] transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-3 min-w-0">
          <HardDrive className="w-4 h-4 text-[#006400] shrink-0" aria-hidden="true" />
          <div className="min-w-0">
            <p className="font-heading text-sm font-semibold text-[#222222]">
              Saved in This Browser ({visible.length})
            </p>
            <p className="text-xs text-[#666666] truncate">
              Stored locally in your browser’s storage with no external database.
            </p>
          </div>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-[#666666] shrink-0 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div className="p-5 border-t border-neutral-200 bg-[#F7F9F6] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#666666]">
              Only visible on this device and browser. You can export a JSON copy or clear it
              at any time.
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium bg-white border border-neutral-300 text-[#222222] hover:border-[#006400] rounded-sm cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Export JSON</span>
              </button>
              <button
                type="button"
                onClick={clearBrowserSubmissions}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium bg-white border border-red-200 text-red-700 hover:bg-red-50 rounded-sm cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear All</span>
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {visible.map((record) => (
              <div
                key={record.id}
                className="p-4 bg-white border border-neutral-200 rounded-sm text-xs"
              >
                <div className="flex items-start justify-between gap-3 mb-2 pb-2 border-b border-neutral-100">
                  <div>
                    <p className="font-semibold text-[#006400]">
                      {record.formName} ·{' '}
                      <span className="text-[#666666] font-normal">
                        Saved in Browser Storage
                      </span>
                    </p>
                    <p className="font-medium text-[#222222] mt-0.5">{record.subject}</p>
                    <p className="text-[11px] text-[#666666] font-mono tabular-nums mt-0.5">
                      {new Date(record.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteBrowserSubmission(record.id)}
                    aria-label={`Remove saved ${record.formName} record`}
                    className="p-1.5 text-[#666666] hover:text-red-700 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                  {Object.entries(record.fields).map(([label, val]) => (
                    <div key={label}>
                      <dt className="text-[#666666]">{label}</dt>
                      <dd className="text-[#222222] break-words">{val}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
