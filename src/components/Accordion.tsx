import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  Landmark,
  Globe2,
  GraduationCap,
  Zap,
  HeartPulse,
  Sprout,
  ShieldCheck,
  ChevronDown,
  Download,
  Clock,
  FileText,
} from 'lucide-react';
import type { ThesisChapter } from '../data/chapters';
import { BookmarkButton } from './BookmarkButton';

const CHAPTER_ICONS = {
  BarChart3,
  Landmark,
  Globe2,
  GraduationCap,
  Zap,
  HeartPulse,
  Sprout,
  ShieldCheck,
};

export function ChapterAccordion({ chapters }: { chapters: ThesisChapter[] }) {
  const [openChapter, setOpenChapter] = useState<number | null>(1);

  return (
    <div className="divide-y divide-neutral-200 border border-neutral-200 rounded-sm bg-white">
      {chapters.map((chapter) => {
        const Icon = CHAPTER_ICONS[chapter.iconName];
        const isOpen = openChapter === chapter.number;
        const panelId = `chapter-panel-${chapter.number}`;
        const buttonId = `chapter-btn-${chapter.number}`;

        return (
          <div key={chapter.number} className="transition-colors">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenChapter(isOpen ? null : chapter.number)}
                className="w-full px-5 sm:px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#F7F9F6] transition-colors cursor-pointer"
              >
                <div className="flex items-start sm:items-center gap-4 min-w-0">
                  <span className="w-10 h-10 rounded-sm bg-[#F7F9F6] border border-neutral-200 flex items-center justify-center text-[#006400] shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#666666] font-mono tabular-nums mb-0.5">
                      <span>{chapter.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {chapter.status === 'available' && chapter.pdfUrl
                          ? 'PDF Available'
                          : 'Coming Soon'}
                      </span>
                    </div>
                    <span className="font-heading text-base sm:text-lg font-semibold text-[#222222] block">
                      {chapter.title}
                    </span>
                  </div>
                </div>

                <ChevronDown
                  className={`w-5 h-5 text-[#666666] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#006400]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="px-5 sm:px-6 pb-6 pt-1 pl-5 sm:pl-20 bg-[#F7F9F6]/60 border-t border-neutral-100"
              >
                <p className="text-sm sm:text-base text-[#222222] leading-relaxed max-w-3xl mb-3">
                  {chapter.description}
                </p>
                <p className="text-xs text-[#666666] leading-relaxed mb-5 max-w-2xl">
                  {chapter.scopeNote}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  {chapter.status === 'available' && chapter.pdfUrl ? (
                    <a
                      href={chapter.pdfUrl}
                      download
                      className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-medium bg-[#006400] text-white hover:bg-[#004b00] rounded-sm transition-colors"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Download Chapter {chapter.number} PDF</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-medium bg-white border border-neutral-300 text-[#666666] rounded-sm">
                      <Clock className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                      <span>Chapter {chapter.number} PDF — Coming Soon</span>
                    </span>
                  )}

                  <Link
                    to="/thesis#request-brief"
                    className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-medium text-[#006400] hover:text-[#004b00] underline underline-offset-4"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Request Brief Updates</span>
                  </Link>

                  <BookmarkButton
                    compact
                    item={{
                      id: `chapter-${chapter.number}`,
                      type: 'chapter',
                      title: `${chapter.code}: ${chapter.title}`,
                      subtitle: 'The Kwara Development Thesis',
                      to: '/thesis#chapters',
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
