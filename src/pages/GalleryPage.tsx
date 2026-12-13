import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GalleryItem, STUDIO_ASSETS } from '../data/bakeryData';
import { filterGalleryItems } from '../utils/bakeryLogic';
import { StudioAssetPlate } from '../components/StudioAssetPlate';

// Strictly uses Gallery's 3 dedicated unique slots from the 30-asset allocation
const GALLERY_SHOWCASE_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Pleated Wafer Sail Monolith',
    category: 'Sculptural',
    caption:
      'Architectural ivory buttercream sculpted with translucent pleated wafer-paper sails and pressed crimson rose petals.',
    details: 'Two extended tiers · Textured Swiss meringue · Dried crimson rose',
    asset: STUDIO_ASSETS.galSculpturalWafer,
  },
  {
    id: 'gal-2',
    title: 'Macro Lambeth Relief Detail',
    category: 'Craft & Detail',
    caption:
      'Close-up study of triple-layered star-tip shells, fine piped drop-strings, and micro sugar pearls.',
    details: 'Hand-piped Lambeth artistry · Natural berry pigment tinting',
    asset: STUDIO_ASSETS.galLambethMacro,
  },
  {
    id: 'gal-3',
    title: 'Terrace Reception Cake Cutting',
    category: 'Wedding',
    caption:
      'Stone-terrace reception styling pairing tiered patisserie with crystal coupes and garden florals.',
    details: 'Estate wedding installation · Custom ceramic pedestal styling',
    asset: STUDIO_ASSETS.galEstateCutting,
  },
];

const GALLERY_FILTERS = ['All', 'Sculptural', 'Craft & Detail', 'Wedding'] as const;

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = filterGalleryItems(GALLERY_SHOWCASE_ITEMS, selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length,
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visibleItems.length]);

  const activeItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] ?? null : null;

  return (
    <div className="bg-[#FFF9F6] min-h-screen">
      {/* Gallery Header */}
      <section className="bg-white py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-3">
                Atelier Photography Gallery
              </p>
              <h1 className="font-serif text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.06] text-[#76152D]">
                Textures, tiers &amp;{' '}
                <span className="font-script text-[clamp(2.8rem,4.8vw,4.2rem)] text-[#B90826] font-normal pl-1">
                  fleeting details.
                </span>
              </h1>
            </div>
            <p className="max-w-[44ch] text-[15px] leading-[1.7] text-[#573A38]">
              Select any frame to open the full-screen lightbox viewer with keyboard
              navigation, finish notes, and sculptural details.
            </p>
          </div>

          <div
            className="mt-9 pt-7 border-t border-[#E8C9CC] flex flex-wrap gap-2"
            role="group"
            aria-label="Filter gallery by category"
          >
            {GALLERY_FILTERS.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-[0.06em] uppercase border transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] ${
                    active
                      ? 'bg-[#B90826] border-[#B90826] text-white'
                      : 'bg-[#FFF9F6] border-[#E8C9CC] text-[#76152D] hover:border-[#B90826]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Responsive Editorial Grid */}
      <section className="py-14 sm:py-20 px-5 sm:px-8 lg:px-12">
        <div className="max-w-[1320px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
            {visibleItems.map((item, idx) => (
              <article
                key={item.id}
                className="group rounded-xl border border-[#E8C9CC] bg-white overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open full-screen viewer for ${item.title}`}
                  className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826]"
                >
                  <div className="relative aspect-[3/4] overflow-hidden border-b border-[#E8C9CC]">
                    <StudioAssetPlate
                      asset={item.asset}
                      showShootTag
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white/90 border border-[#E8C9CC] text-[#76152D] group-hover:bg-[#B90826] group-hover:text-white inline-flex items-center justify-center transition-colors shadow-sm">
                      <Expand className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="p-6">
                    <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#B90826]">
                      {item.category}
                    </p>
                    <h2 className="mt-1.5 font-serif text-2xl text-[#76152D] group-hover:text-[#B90826] transition-colors">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#573A38]">
                      {item.caption}
                    </p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Screen Image Lightbox Viewer */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Gallery viewer: ${activeItem.title}`}
            className="fixed inset-0 z-50 bg-[#1B050A]/96 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between text-[#FFF9F6]"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-xs tracking-[0.16em] uppercase text-[#F3D4D5] tabular-nums">
                {lightboxIndex + 1} / {visibleItems.length} · {activeItem.category}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close full-screen viewer"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#B90826] text-white inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Main Viewer Frame + Prev/Next */}
            <div
              className="flex-1 flex items-center justify-center gap-3 sm:gap-6 my-4 min-h-0"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + visibleItems.length) % visibleItems.length,
                  )
                }
                aria-label="Previous gallery image"
                className="w-11 h-11 rounded-full bg-white/15 hover:bg-[#B90826] text-white inline-flex items-center justify-center shrink-0 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <motion.div
                key={activeItem.id}
                initial={{ scale: 0.985 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-3xl max-h-[68vh] aspect-[4/3] rounded-xl overflow-hidden border border-[#D98D9B]/35 bg-[#FFF9F6] shadow-2xl"
              >
                <StudioAssetPlate
                  asset={activeItem.asset}
                  showShootTag
                  className="w-full h-full object-contain bg-[#1a0509]"
                />
              </motion.div>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                }
                aria-label="Next gallery image"
                className="w-11 h-11 rounded-full bg-white/15 hover:bg-[#B90826] text-white inline-flex items-center justify-center shrink-0 transition-colors"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Caption Footer */}
            <div
              className="max-w-2xl mx-auto text-center text-[#FFF9F6]"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="font-serif text-xl sm:text-2xl">{activeItem.title}</h2>
              <p className="mt-1.5 text-sm text-[#F3D4D5]">{activeItem.caption}</p>
              <p className="mt-1 text-xs text-[#D98D9B]">{activeItem.details}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
