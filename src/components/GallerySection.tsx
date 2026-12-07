import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/academyData';
import { ImageWithFallback } from './AcademyVisuals';

function GalleryPlaceholderVisual({
  categoryLabel,
  title,
}: {
  categoryLabel: string;
  title: string;
}) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#0B1B3B] via-[#13294B] to-[#071229] flex flex-col items-center justify-center p-6 text-center select-none">
      <svg
        viewBox="0 0 80 80"
        fill="none"
        aria-hidden="true"
        className="w-14 h-14 text-[#E7C36A] mb-3 opacity-90"
      >
        <circle
          cx="40"
          cy="40"
          r="34"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity="0.45"
        />
        <line
          x1="20"
          y1="60"
          x2="60"
          y2="20"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1="20"
          y1="20"
          x2="60"
          y2="60"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-xs font-medium text-[#E7C36A]">
        {categoryLabel}
      </span>
      <span className="mt-1 font-display text-lg font-bold text-white leading-snug max-w-[16rem]">
        {title}
      </span>
      <span className="mt-1.5 text-xs text-slate-300">
        Academy Photo Placeholder
      </span>
    </div>
  );
}

const FILTER_TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'training', label: 'Training Sessions' },
  { id: 'demonstrations', label: 'Demonstrations' },
  { id: 'competitions', label: 'Competitions' },
  { id: 'activities', label: 'Academy Activities' },
];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const selectedIndex = selectedItem
    ? visibleItems.findIndex((item) => item.id === selectedItem.id)
    : -1;

  const showPrevious = useCallback(() => {
    if (selectedIndex < 0 || visibleItems.length === 0) return;
    const prevIndex =
      (selectedIndex - 1 + visibleItems.length) % visibleItems.length;
    setSelectedItem(visibleItems[prevIndex]);
  }, [selectedIndex, visibleItems]);

  const showNext = useCallback(() => {
    if (selectedIndex < 0 || visibleItems.length === 0) return;
    const nextIndex = (selectedIndex + 1) % visibleItems.length;
    setSelectedItem(visibleItems[nextIndex]);
  }, [selectedIndex, visibleItems]);

  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      } else if (event.key === 'ArrowLeft') {
        showPrevious();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem, showPrevious, showNext]);

  return (
    <section
      id="gallery"
      className="bg-slate-50 border-b border-slate-200 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#C69214]">
              Academy Gallery
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1B3B] tracking-tight leading-tight text-balance">
              Training, Demonstrations & Championship Heritage
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Visual highlights representing Silambam training sessions, stage
              demonstrations, competition standards, and academy activities.
            </p>
          </div>

          {/* Segmented Filter Tabs */}
          <div
            role="group"
            aria-label="Filter gallery by category"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/75 rounded-xl self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1B3B] ${
                    isActive
                      ? 'bg-[#0B1B3B] text-white shadow-sm'
                      : 'text-slate-700 hover:text-[#0B1B3B] hover:bg-white/70'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="group text-left bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-[#0B1B3B]/40 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1B3B]"
            >
              <div
                className={`relative aspect-[4/3] overflow-hidden ${
                  item.visualType === 'heritage-activity'
                    ? 'bg-white flex items-center justify-center p-4'
                    : 'bg-[#0B1B3B]'
                }`}
              >
                {item.imageSrc ? (
                  <ImageWithFallback
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    loading="lazy"
                    className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
                      item.visualType === 'heritage-activity'
                        ? 'object-contain'
                        : item.imageClassName || 'object-cover object-center'
                    }`}
                    fallbackTitle={item.title}
                  />
                ) : (
                  <GalleryPlaceholderVisual
                    categoryLabel={item.categoryLabel}
                    title={item.title}
                  />
                )}
                <span
                  aria-hidden="true"
                  className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#0B1B3B]/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                >
                  <Expand className="w-4 h-4" />
                </span>
              </div>

              <div className="p-5">
                <p className="text-xs font-medium text-[#C69214]">
                  {item.categoryLabel}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#0B1B3B]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 bg-[#071229]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
              <div>
                <p className="text-xs font-medium text-[#C69214]">
                  {selectedItem.categoryLabel}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B1B3B]">
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close gallery viewer"
                className="w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1B3B]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div
              className={`relative aspect-[16/10] max-h-[65vh] w-full flex items-center justify-center ${
                selectedItem.visualType === 'heritage-activity'
                  ? 'bg-white'
                  : 'bg-[#0B1B3B]'
              }`}
            >
              {selectedItem.imageSrc ? (
                <ImageWithFallback
                  src={selectedItem.imageSrc}
                  alt={selectedItem.imageAlt}
                  className={`w-full h-full ${
                    selectedItem.visualType === 'heritage-activity'
                      ? 'object-contain p-6'
                      : 'object-contain'
                  }`}
                />
              ) : (
                <GalleryPlaceholderVisual
                  categoryLabel={selectedItem.categoryLabel}
                  title={selectedItem.title}
                />
              )}

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-[#0B1B3B] hover:bg-white flex items-center justify-center shadow-md transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-[#0B1B3B] hover:bg-white flex items-center justify-center shadow-md transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <p className="text-sm text-slate-700">{selectedItem.caption}</p>
              <span className="text-xs font-medium text-slate-500 tabular-nums shrink-0">
                {selectedIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
