import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
import {
  CAKE_COLLECTION_CATEGORIES,
  CakeCatalogItem,
  FULL_CAKE_CATALOG,
} from '../data/bakeryData';
import { filterCakeCollections } from '../utils/bakeryLogic';
import { StudioAssetPlate } from '../components/StudioAssetPlate';

interface CollectionsPageProps {
  onEnquireCake: (cake: CakeCatalogItem) => void;
}

export function CollectionsPage({ onEnquireCake }: CollectionsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCake, setActiveCake] = useState<CakeCatalogItem | null>(null);

  const filteredCakes = filterCakeCollections(
    FULL_CAKE_CATALOG,
    selectedCategory,
    searchQuery,
  );

  useEffect(() => {
    if (!activeCake) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveCake(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCake]);

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  return (
    <div className="bg-[#FFF9F6] min-h-screen">
      {/* Collection Header */}
      <section className="bg-white py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-3">
                Curated Cake Collections
              </p>
              <h1 className="font-serif text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.06] text-[#76152D]">
                Six signature silhouettes{' '}
                <span className="font-script text-[clamp(2.8rem,4.8vw,4.2rem)] text-[#B90826] font-normal pl-1">
                  made to be tailored.
                </span>
              </h1>
            </div>
            <p className="lg:col-span-5 text-[15px] leading-[1.7] text-[#573A38]">
              Filter by style or flavour note, open any cake for full sponge, filling, and
              customisation details, and send your chosen design directly into our enquiry
              brief.
            </p>
          </div>

          {/* Interactive Filter Bar & Search */}
          <div className="mt-10 pt-8 border-t border-[#E8C9CC] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter cakes by category"
            >
              {CAKE_COLLECTION_CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold tracking-[0.06em] uppercase border transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] ${
                      isSelected
                        ? 'bg-[#B90826] border-[#B90826] text-white'
                        : 'bg-[#FFF9F6] border-[#E8C9CC] text-[#76152D] hover:border-[#B90826]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <label htmlFor="collection-search" className="sr-only">
                Search cake styles or flavours
              </label>
              <Search
                className="w-4 h-4 text-[#76152D]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="collection-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by flavour or detail..."
                className="w-full rounded-full border border-[#E8C9CC] bg-[#FFF9F6] pl-10 pr-4 py-2.5 text-sm text-[#573A38] placeholder:text-[#573A38]/45 focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Grid or Empty State */}
      <section className="py-14 sm:py-20 px-5 sm:px-8 lg:px-12">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex items-center justify-between mb-7 text-xs text-[#573A38]/85">
            <p className="tabular-nums">
              Showing {filteredCakes.length} of {FULL_CAKE_CATALOG.length} signature designs
              {selectedCategory !== 'All' ? ` · ${selectedCategory}` : ''}
            </p>
            {(selectedCategory !== 'All' || searchQuery.trim() !== '') && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="font-semibold uppercase tracking-[0.1em] text-[#B90826] hover:text-[#76152D]"
              >
                Reset Filters
              </button>
            )}
          </div>

          {filteredCakes.length === 0 ? (
            <div className="rounded-xl border border-[#E8C9CC] bg-white p-10 sm:p-14 text-center max-w-xl mx-auto">
              <p className="font-script text-4xl text-[#B90826]">No matches found</p>
              <h2 className="mt-2 font-serif text-2xl text-[#76152D]">
                No cakes matched your current filter.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#573A38]">
                Every silhouette in our studio can also be custom-combined. Clear your
                filter to view all six collections, or request a completely bespoke brief.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-6 py-3 rounded-full bg-[#B90826] hover:bg-[#76152D] text-white text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
                >
                  Show All Collections
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCakes.map((cake) => (
                <article
                  key={cake.id}
                  className="group rounded-xl border border-[#E8C9CC] bg-white overflow-hidden flex flex-col justify-between hover:border-[#B90826] transition-colors"
                >
                  <div>
                    <div className="aspect-[4/3] overflow-hidden border-b border-[#E8C9CC]">
                      <StudioAssetPlate
                        asset={cake.asset}
                        showShootTag
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs text-[#573A38]/80">
                        <span className="text-[#B90826] font-medium">{cake.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{cake.tierRange}</span>
                      </div>
                      <h2 className="mt-2 font-serif text-2xl text-[#76152D] group-hover:text-[#B90826] transition-colors">
                        {cake.name}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#573A38]">
                        {cake.description}
                      </p>
                      <p className="mt-4 pt-3 border-t border-[#E8C9CC]/70 text-xs text-[#76152D]">
                        Recommended Flavour: {cake.flavourProfile}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveCake(cake)}
                      className="flex-1 py-2.5 px-4 rounded-full border border-[#E8C9CC] hover:border-[#B90826] text-[#76152D] hover:text-[#B90826] text-xs font-semibold tracking-[0.1em] uppercase transition-colors"
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onEnquireCake(cake)}
                      className="flex-1 py-2.5 px-4 rounded-full bg-[#B90826] hover:bg-[#76152D] text-white text-xs font-semibold tracking-[0.1em] uppercase transition-colors"
                    >
                      Enquire
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Interactive Cake Detail View Modal */}
      <AnimatePresence>
        {activeCake && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setActiveCake(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cake-detail-heading"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#2A060E]/75 backdrop-blur-sm"
          >
            <motion.div
              initial={{ y: 12, scale: 0.99 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 8, scale: 0.99 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FFF9F6] border border-[#E8C9CC] rounded-2xl shadow-2xl grid grid-cols-1 md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setActiveCake(null)}
                aria-label="Close cake details"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white border border-[#E8C9CC] flex items-center justify-center text-[#76152D] hover:bg-[#B90826] hover:text-white transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[420px] border-b md:border-b-0 md:border-r border-[#E8C9CC]">
                <StudioAssetPlate asset={activeCake.asset} showShootTag />
              </div>

              <div className="md:col-span-7 p-6 sm:p-9 flex flex-col justify-between">
                <div>
                  <button
                    type="button"
                    onClick={() => setActiveCake(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#76152D]/80 hover:text-[#B90826] mb-4"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Back to Collections</span>
                  </button>

                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#B90826]">
                    {activeCake.category} · {activeCake.tierRange}
                  </p>
                  <h2
                    id="cake-detail-heading"
                    className="mt-2 font-serif text-3xl text-[#76152D]"
                  >
                    {activeCake.name}
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#573A38]">
                    {activeCake.description}
                  </p>

                  <dl className="mt-6 pt-5 border-t border-[#E8C9CC] space-y-4 text-sm">
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.12em] text-[#76152D]/75">
                        Recommended Sponge &amp; Pairing
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#76152D]">
                        {activeCake.flavourProfile}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.12em] text-[#76152D]/75">
                        Available Fillings
                      </dt>
                      <dd className="mt-1 text-[#573A38]">
                        {activeCake.fillingOptions.join(' · ')}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.12em] text-[#76152D]/75">
                        Frosting &amp; Finish
                      </dt>
                      <dd className="mt-0.5 text-[#573A38]">{activeCake.frostingFinish}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.12em] text-[#76152D]/75">
                        Customisation Possibilities
                      </dt>
                      <dd className="mt-0.5 text-[#573A38]">
                        {activeCake.customisationNotes}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.12em] text-[#76152D]/75">
                        Ideal Occasions
                      </dt>
                      <dd className="mt-0.5 text-[#76152D]">
                        {activeCake.idealOccasions.join(' · ')}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-7 pt-5 border-t border-[#E8C9CC] flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const chosen = activeCake;
                      setActiveCake(null);
                      onEnquireCake(chosen);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#B90826] hover:bg-[#76152D] text-white text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
                  >
                    <span>Enquire About This Cake</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
