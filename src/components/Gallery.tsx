import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import type { GalleryPhoto } from '../data/news';
import { EditorialImage } from './EditorialImage';

const GALLERY_CATEGORIES = [
  'All',
  'Town Halls',
  'Research & Policy',
  'Community & Heritage',
  'Industrial & Sector Visits',
] as const;

export function Gallery({ photos }: { photos: GalleryPhoto[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? photos
      : photos.filter((photo) => photo.category === selectedCategory);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, filtered.length]);

  const activePhoto = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <div>
      {/* Interactive Category Filter */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {GALLERY_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => {
                setSelectedCategory(category);
                setActiveIndex(null);
              }}
              className={`px-4 py-2 min-h-[40px] text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#006400] text-white border-[#006400]'
                  : 'bg-white text-[#222222] border-neutral-200 hover:border-[#006400]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((photo, index) => (
          <figure
            key={photo.id}
            className="group bg-white border border-neutral-200 rounded-sm overflow-hidden flex flex-col"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open ${photo.title} in lightbox`}
              className="relative aspect-[4/3] overflow-hidden bg-[#F7F9F6] cursor-pointer text-left"
            >
              <EditorialImage
                src={photo.image}
                alt={photo.imageAlt}
                fallbackTitle={photo.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 bg-black/65 text-white rounded-sm opacity-90 group-hover:bg-[#006400] transition-colors">
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              </span>
            </button>

            <figcaption className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#006400] font-medium mb-1">
                  {photo.category}
                  {photo.isPlaceholder ? ' · Editorial Placeholder' : ''}
                </p>
                <h4 className="font-heading text-sm font-semibold text-[#222222] mb-1">
                  {photo.title}
                </h4>
              </div>
              <p className="text-xs text-[#666666] leading-relaxed">{photo.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
        >
          <div className="relative max-w-4xl w-full bg-white rounded-sm overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-neutral-200">
              <div className="min-w-0">
                <p className="text-xs text-[#006400] font-medium">
                  {activePhoto.category} · Image {activeIndex + 1} of {filtered.length}
                </p>
                <h4 className="font-heading text-sm sm:text-base font-semibold text-[#222222] truncate">
                  {activePhoto.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="w-10 h-10 inline-flex items-center justify-center text-[#222222] hover:bg-[#F7F9F6] rounded-sm cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-neutral-950 flex items-center justify-center max-h-[70vh] overflow-hidden">
              <EditorialImage
                src={activePhoto.image}
                alt={activePhoto.imageAlt}
                fallbackTitle={activePhoto.title}
                className="max-h-[70vh] w-auto object-contain"
              />
              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + filtered.length) % filtered.length
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/65 hover:bg-[#006400] text-white rounded-sm inline-flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % filtered.length)}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/65 hover:bg-[#006400] text-white rounded-sm inline-flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 bg-white border-t border-neutral-200">
              <p className="text-sm text-[#666666]">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
