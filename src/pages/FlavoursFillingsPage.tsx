import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
import {
  BUTTERCREAM_VARIETIES,
  EXPANDED_FLAVOUR_CATALOG,
  EXPANSION_STUDIO_ASSETS,
  ExpandedFlavourItem,
  FLAVOUR_FILTER_CATEGORIES,
  GANACHE_FINISHING_OPTIONS,
  PREMIUM_FILLINGS_SHOWCASE,
} from '../data/expansionData';
import { filterFlavours } from '../utils/bakeryLogic';
import { StudioAssetPlate } from '../components/StudioAssetPlate';
import {
  ButtercreamSwirlDraw,
  FrostingSectionReveal,
  IcingRibbonDivider,
} from '../components/FrostingMotion';

interface FlavoursFillingsPageProps {
  onEnquireFlavour: (flavour: ExpandedFlavourItem) => void;
}

export function FlavoursFillingsPage({ onEnquireFlavour }: FlavoursFillingsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFlavour, setActiveFlavour] = useState<ExpandedFlavourItem | null>(null);

  const visibleFlavours = filterFlavours(
    EXPANDED_FLAVOUR_CATALOG,
    selectedCategory,
    searchQuery,
  );

  useEffect(() => {
    if (!activeFlavour) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveFlavour(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeFlavour]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  return (
    <div className="bg-[#FFF9F6] min-h-screen">
      {/* Editorial Header + Flagship Slice Photography */}
      <section className="bg-white py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <FrostingSectionReveal className="lg:col-span-6">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-3">
              Flavours &amp; Fillings
            </p>
            <h1 className="font-serif text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.06] text-[#76152D]">
              Layered sponges, orchard compotes &amp;{' '}
              <span className="font-script text-[clamp(2.8rem,4.9vw,4.3rem)] text-[#B90826] font-normal block mt-1 leading-[0.88]">
                cultured buttercreams.
              </span>
            </h1>
            <p className="mt-5 text-base sm:text-[17px] leading-[1.75] text-[#573A38] max-w-[52ch]">
              Explore fourteen curated flavour pairings crafted in small batches—from
              single-origin 70% dark couverture and cherry compotes to chamomile honey,
              elderflower curds, and barely sweet Swiss meringue.
            </p>
            <ButtercreamSwirlDraw className="w-40 h-11 mt-6" />
          </FrostingSectionReveal>

          <FrostingSectionReveal delay={0.08} className="lg:col-span-6">
            <div className="rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] p-3">
              <div className="aspect-[4/3] overflow-hidden rounded-lg">
                <StudioAssetPlate
                  asset={EXPANSION_STUDIO_ASSETS.flavCherryGanacheSlice}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3 px-2 pb-1 text-xs text-[#573A38]/85 flex justify-between gap-2">
                <span>70% dark chocolate sponge layered with ruby Morello cherry compote</span>
                <span className="text-[#B90826] shrink-0">
                  {EXPANSION_STUDIO_ASSETS.flavCherryGanacheSlice.slotId}
                </span>
              </p>
            </div>
          </FrostingSectionReveal>
        </div>

        {/* Category Filter Tabs & Search */}
        <div className="max-w-[1320px] mx-auto mt-12 pt-8 border-t border-[#E8C9CC] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter flavours by category"
          >
            {FLAVOUR_FILTER_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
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

          <div className="relative w-full lg:w-72 shrink-0">
            <label htmlFor="flavour-search" className="sr-only">
              Search sponges, fruit compotes, or pairings
            </label>
            <Search
              className="w-4 h-4 text-[#76152D]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="flavour-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fruit, nut, or cocoa..."
              className="w-full rounded-full border border-[#E8C9CC] bg-[#FFF9F6] pl-10 pr-4 py-2.5 text-sm text-[#573A38] placeholder:text-[#573A38]/45 focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
            />
          </div>
        </div>
      </section>

      {/* 14-Flavour Tasting Catalogue Grid */}
      <section className="py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex items-center justify-between mb-8 text-xs text-[#573A38]/85">
            <p className="tabular-nums">
              Showing {visibleFlavours.length} of {EXPANDED_FLAVOUR_CATALOG.length} flavour
              pairings
              {selectedCategory !== 'All' ? ` · ${selectedCategory}` : ''}
            </p>
            {(selectedCategory !== 'All' || searchQuery.trim() !== '') && (
              <button
                type="button"
                onClick={resetFilters}
                className="font-semibold uppercase tracking-[0.1em] text-[#B90826] hover:text-[#76152D]"
              >
                Reset Filters
              </button>
            )}
          </div>

          {visibleFlavours.length === 0 ? (
            <div className="rounded-xl border border-[#E8C9CC] bg-white p-10 text-center max-w-xl mx-auto">
              <p className="font-script text-4xl text-[#B90826]">No flavours matched</p>
              <h2 className="mt-2 font-serif text-2xl text-[#76152D]">
                Try clearing your current flavour filter.
              </h2>
              <p className="mt-3 text-sm text-[#573A38] leading-relaxed">
                Our kitchen also welcomes custom sponge and compote pairings tailored to
                your menu.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 px-6 py-3 rounded-full bg-[#B90826] hover:bg-[#76152D] text-white text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
              >
                Show All 14 Flavours
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {visibleFlavours.map((item) => {
                const uniqueCardSlotIds = [
                  'BB-PHOTO-32',
                  'BB-PHOTO-33',
                  'BB-PHOTO-34',
                  'BB-PHOTO-35',
                  'BB-PHOTO-36',
                ];
                const isFirstForSlot =
                  uniqueCardSlotIds.includes(item.asset.slotId) &&
                  EXPANDED_FLAVOUR_CATALOG.find(
                    (entry) => entry.asset.slotId === item.asset.slotId,
                  )?.id === item.id;

                return (
                  <article
                    key={item.id}
                    className="group rounded-xl border border-[#E8C9CC] bg-white overflow-hidden flex flex-col justify-between hover:border-[#B90826] transition-colors"
                  >
                    <div>
                      {isFirstForSlot ? (
                        <div className="aspect-[4/3] overflow-hidden border-b border-[#E8C9CC]">
                          <StudioAssetPlate
                            asset={item.asset}
                            showShootTag
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                        </div>
                      ) : (
                        <div className="aspect-[4/3] border-b border-[#E8C9CC] bg-[#FFF9F6] p-6 flex flex-col justify-between">
                          <div className="flex items-center justify-between text-[10px] tracking-[0.16em] uppercase text-[#76152D]/70">
                            <span>Tasting Dossier</span>
                            <span>{item.seasonality}</span>
                          </div>
                          <div className="space-y-2.5 my-auto py-3">
                            <div className="rounded-lg border border-[#E8C9CC] bg-white px-3.5 py-2.5">
                              <span className="block text-[10px] uppercase tracking-[0.14em] text-[#B90826]">
                                Sponge Layer
                              </span>
                              <span className="mt-0.5 block font-serif text-sm text-[#76152D]">
                                {item.cakeComponent}
                              </span>
                            </div>
                            <div className="rounded-lg border border-[#E8C9CC] bg-[#F3D4D5]/35 px-3.5 py-2.5">
                              <span className="block text-[10px] uppercase tracking-[0.14em] text-[#B90826]">
                                Interior Compote / Cream
                              </span>
                              <span className="mt-0.5 block font-serif text-sm text-[#76152D]">
                                {item.fillingComponent}
                              </span>
                            </div>
                            <div className="rounded-lg border border-[#E8C9CC] bg-white px-3.5 py-2.5">
                              <span className="block text-[10px] uppercase tracking-[0.14em] text-[#B90826]">
                                Finishing Coat
                              </span>
                              <span className="mt-0.5 block font-serif text-sm text-[#76152D]">
                                {item.buttercreamPairing}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}
                      <div className="p-6">
                        <div className="flex items-center gap-2 text-xs text-[#573A38]/80">
                          <span className="text-[#B90826] font-medium">{item.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.seasonality}</span>
                        </div>
                        <h2 className="mt-2 font-serif text-2xl text-[#76152D] group-hover:text-[#B90826] transition-colors">
                          {item.name}
                        </h2>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#573A38]">
                          {item.description}
                        </p>

                      <dl className="mt-4 pt-4 border-t border-[#E8C9CC]/80 space-y-2 text-xs">
                        <div>
                          <dt className="text-[#76152D]/70 uppercase tracking-[0.1em]">
                            Cake &amp; Filling
                          </dt>
                          <dd className="mt-0.5 text-[#76152D] font-medium">
                            {item.cakeComponent} · {item.fillingComponent}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[#76152D]/70 uppercase tracking-[0.1em]">
                            Pairing Note
                          </dt>
                          <dd className="mt-0.5 text-[#573A38]">{item.pairingSuggestion}</dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  <div className="px-6 pb-6 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveFlavour(item)}
                      className="flex-1 py-2.5 px-4 rounded-full border border-[#E8C9CC] hover:border-[#B90826] text-[#76152D] hover:text-[#B90826] text-xs font-semibold tracking-[0.1em] uppercase transition-colors"
                    >
                      Flavour Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onEnquireFlavour(item)}
                      className="flex-1 py-2.5 px-4 rounded-full bg-[#B90826] hover:bg-[#76152D] text-white text-xs font-semibold tracking-[0.1em] uppercase transition-colors"
                    >
                      Select Flavour
                    </button>
                  </div>
                </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Fillings, Buttercream Varieties & Ganache Finishes */}
      <section className="bg-white py-16 sm:py-24 px-5 sm:px-8 lg:px-12">
        <div className="max-w-[1320px] mx-auto space-y-16">
          {/* Premium Fillings */}
          <div>
            <div className="max-w-2xl mb-9">
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-2">
                Inside Every Slice
              </p>
              <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.85rem)] leading-tight text-[#76152D]">
                Premium Fillings, Buttercreams &amp; Ganache Finishes
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {PREMIUM_FILLINGS_SHOWCASE.map((filling) => (
                <div
                  key={filling.title}
                  className="rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] p-6"
                >
                  <h3 className="font-serif text-xl text-[#76152D]">{filling.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#573A38]">
                    {filling.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <IcingRibbonDivider className="w-full h-7" />

          {/* Split Showcase: Buttercream Varieties & Ganache Finishing */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-5">
              <h3 className="font-serif text-2xl sm:text-3xl text-[#76152D]">
                Buttercream Varieties
              </h3>
              <div className="divide-y divide-[#E8C9CC] border-y border-[#E8C9CC]">
                {BUTTERCREAM_VARIETIES.map((bc) => (
                  <div key={bc.name} className="py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-serif text-lg text-[#76152D]">{bc.name}</p>
                      <span className="text-xs text-[#B90826]">{bc.texture}</span>
                    </div>
                    <p className="mt-1 text-sm text-[#573A38]">Best suited for: {bc.bestFor}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <h3 className="font-serif text-2xl sm:text-3xl text-[#76152D]">
                Ganache &amp; Structural Coating
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {GANACHE_FINISHING_OPTIONS.map((ganache) => (
                  <div
                    key={ganache.name}
                    className="rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] p-5"
                  >
                    <p className="font-serif text-lg text-[#76152D]">{ganache.name}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#573A38]">
                      {ganache.note}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl border border-[#E8C9CC] overflow-hidden aspect-[4/3]">
                  <StudioAssetPlate
                    asset={EXPANSION_STUDIO_ASSETS.flavSwissMeringueRibbon}
                    showShootTag
                  />
                </div>
                <div className="rounded-xl border border-[#E8C9CC] overflow-hidden aspect-[4/3]">
                  <StudioAssetPlate
                    asset={EXPANSION_STUDIO_ASSETS.flavDarkMirrorGanache}
                    showShootTag
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Flavour Detail Modal */}
      <AnimatePresence>
        {activeFlavour && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setActiveFlavour(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="flavour-modal-heading"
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
                onClick={() => setActiveFlavour(null)}
                aria-label="Close flavour details"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white border border-[#E8C9CC] flex items-center justify-center text-[#76152D] hover:bg-[#B90826] hover:text-white transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[400px] border-b md:border-b-0 md:border-r border-[#E8C9CC]">
                <StudioAssetPlate asset={activeFlavour.asset} showShootTag />
              </div>

              <div className="md:col-span-7 p-6 sm:p-9 flex flex-col justify-between">
                <div>
                  <button
                    type="button"
                    onClick={() => setActiveFlavour(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#76152D]/80 hover:text-[#B90826] mb-4"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Back to Flavours</span>
                  </button>

                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#B90826]">
                    {activeFlavour.category} · {activeFlavour.seasonality}
                  </p>
                  <h2
                    id="flavour-modal-heading"
                    className="mt-2 font-serif text-3xl text-[#76152D]"
                  >
                    {activeFlavour.name}
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#573A38]">
                    {activeFlavour.description}
                  </p>

                  <dl className="mt-6 pt-5 border-t border-[#E8C9CC] space-y-3.5 text-sm">
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.12em] text-[#76152D]/75">
                        Sponge Base
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#76152D]">
                        {activeFlavour.cakeComponent}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.12em] text-[#76152D]/75">
                        Interior Compote / Curd
                      </dt>
                      <dd className="mt-0.5 text-[#573A38]">
                        {activeFlavour.fillingComponent}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.12em] text-[#76152D]/75">
                        Recommended Buttercream / Finish
                      </dt>
                      <dd className="mt-0.5 text-[#573A38]">
                        {activeFlavour.buttercreamPairing}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.12em] text-[#76152D]/75">
                        Occasion Pairing &amp; Dietary Note
                      </dt>
                      <dd className="mt-0.5 text-[#573A38]">
                        {activeFlavour.pairingSuggestion} ({activeFlavour.dietaryNote})
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-7 pt-5 border-t border-[#E8C9CC]">
                  <button
                    type="button"
                    onClick={() => {
                      const chosen = activeFlavour;
                      setActiveFlavour(null);
                      onEnquireFlavour(chosen);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#B90826] hover:bg-[#76152D] text-white text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
                  >
                    <span>Commission Cake With This Flavour</span>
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
