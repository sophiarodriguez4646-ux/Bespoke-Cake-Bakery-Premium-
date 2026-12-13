import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  COLLECTION_PACKAGES,
  COLLECTION_PACKAGE_FILTERS,
  CollectionPackageCard,
  EXPANSION_STUDIO_ASSETS,
} from '../data/expansionData';
import { filterCollectionPackages } from '../utils/bakeryLogic';
import { StudioAssetPlate } from '../components/StudioAssetPlate';
import { FrostingSectionReveal, IcingRibbonDivider } from '../components/FrostingMotion';

interface CollectionsPackagesPageProps {
  onEnquirePackage: (pkg: CollectionPackageCard) => void;
}

const COLLECTION_IDENTITY_NOTES: Record<string, string> = {
  Signature: 'Heirloom Lambeth piping, satin ribbons, and our most cherished house profiles.',
  Wedding: 'Multi-tier bridal centrepieces paired with guided tasting flights and venue setup.',
  Celebration: 'Thoughtfully scaled milestone tiers crafted for intimate tables and soirées.',
  Minimalist: 'Architectural smooth buttercream, sugar pearls, and quiet restraint.',
  Floral: 'Hand-wired sugar peonies and organically grown pressed meadow blooms.',
  Contemporary: 'Pleated rice-paper geometry, bas-relief textures, and elevated clear risers.',
};

export function CollectionsPackagesPage({
  onEnquirePackage,
}: CollectionsPackagesPageProps) {
  const [selectedFamily, setSelectedFamily] = useState<string>('All');
  const visiblePackages = filterCollectionPackages(COLLECTION_PACKAGES, selectedFamily);

  return (
    <div className="bg-[#FFF9F6] min-h-screen">
      {/* Header + Minimalist Pearl Spotlight */}
      <section className="bg-white py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <FrostingSectionReveal className="lg:col-span-6">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-3">
              Collections &amp; Curated Suites
            </p>
            <h1 className="font-serif text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.06] text-[#76152D]">
              Six signature aesthetics,{' '}
              <span className="font-script text-[clamp(2.8rem,4.9vw,4.3rem)] text-[#B90826] font-normal block mt-1 leading-[0.88]">
                twelve bespoke starting points.
              </span>
            </h1>
            <p className="mt-5 text-base sm:text-[17px] leading-[1.75] text-[#573A38] max-w-[52ch]">
              Explore curated cake suites across our Signature, Wedding, Celebration,
              Minimalist, Floral, and Contemporary families. Every silhouette below is an
              illustrative portfolio guide tailored and quoted individually from your brief.
            </p>
          </FrostingSectionReveal>

          <FrostingSectionReveal delay={0.08} className="lg:col-span-6">
            <div className="rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] p-3">
              <div className="aspect-[4/3] overflow-hidden rounded-lg">
                <StudioAssetPlate
                  asset={EXPANSION_STUDIO_ASSETS.pkgMinimalistPearl}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3 px-2 pb-1 text-xs text-[#573A38]/85 flex justify-between gap-2">
                <span>Minimalist matte alabaster tier adorned with sugar pearls &amp; orchids</span>
                <span className="text-[#B90826] shrink-0">
                  {EXPANSION_STUDIO_ASSETS.pkgMinimalistPearl.slotId}
                </span>
              </p>
            </div>
          </FrostingSectionReveal>
        </div>

        {/* Collection Family Filter Bar */}
        <div className="max-w-[1320px] mx-auto mt-12 pt-8 border-t border-[#E8C9CC]">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter curated collections"
          >
            {COLLECTION_PACKAGE_FILTERS.map((family) => {
              const active = selectedFamily === family;
              return (
                <button
                  key={family}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedFamily(family)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-[0.06em] uppercase border transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] ${
                    active
                      ? 'bg-[#B90826] border-[#B90826] text-white'
                      : 'bg-[#FFF9F6] border-[#E8C9CC] text-[#76152D] hover:border-[#B90826]'
                  }`}
                >
                  {family === 'All' ? 'All Six Collections' : `${family} Collection`}
                </button>
              );
            })}
          </div>
          {selectedFamily !== 'All' && COLLECTION_IDENTITY_NOTES[selectedFamily] && (
            <p className="mt-4 text-sm text-[#76152D]">
              <strong className="font-serif">{selectedFamily} Collection:</strong>{' '}
              {COLLECTION_IDENTITY_NOTES[selectedFamily]}
            </p>
          )}
        </div>
      </section>

      {/* 12 Curated Collection & Package Cards */}
      <section className="py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex items-center justify-between mb-8 text-xs text-[#573A38]/85">
            <p className="tabular-nums">
              Showing {visiblePackages.length} curated designs
              {selectedFamily !== 'All' ? ` in The ${selectedFamily} Collection` : ''}
            </p>
            {selectedFamily !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedFamily('All')}
                className="font-semibold uppercase tracking-[0.1em] text-[#B90826] hover:text-[#76152D]"
              >
                Show All 12 Designs
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visiblePackages.map((pkg) => {
              const photoCardIds = new Set([
                'cp-sig-1',
                'cp-wed-1',
                'cp-wed-2',
                'cp-cel-1',
                'cp-cel-2',
                'cp-flo-1',
                'cp-con-1',
              ]);
              const showUniquePhoto = photoCardIds.has(pkg.id);

              return (
                <article
                  key={pkg.id}
                  className="group rounded-2xl border border-[#E8C9CC] bg-white overflow-hidden flex flex-col justify-between hover:border-[#B90826] transition-colors"
                >
                  <div>
                    {showUniquePhoto ? (
                      <div className="aspect-[4/3] overflow-hidden border-b border-[#E8C9CC]">
                        <StudioAssetPlate
                          asset={pkg.asset}
                          showShootTag
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      </div>
                    ) : (
                      <div className="aspect-[4/3] border-b border-[#E8C9CC] bg-[#FFF9F6] p-6 flex flex-col justify-between">
                        <div className="flex items-center justify-between text-[10px] tracking-[0.18em] uppercase text-[#B90826]">
                          <span>Curated Suite Architecture</span>
                          <span>The {pkg.collectionFamily} Collection</span>
                        </div>
                        <div className="my-auto py-3 space-y-2">
                          <p className="font-script text-3xl text-[#B90826]">
                            {pkg.collectionFamily} Edit
                          </p>
                          <p className="font-serif text-lg text-[#76152D]">{pkg.tierScale}</p>
                        </div>
                        <p className="text-xs text-[#573A38]/80 border-t border-[#E8C9CC] pt-2.5">
                          Tailored per commission with your preferred palette &amp; compotes
                        </p>
                      </div>
                    )}
                    <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="text-[#B90826] font-semibold uppercase tracking-[0.1em]">
                        The {pkg.collectionFamily} Collection
                      </span>
                    </div>
                    <h2 className="mt-2 font-serif text-2xl text-[#76152D] group-hover:text-[#B90826] transition-colors">
                      {pkg.name}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-[#76152D]/80 tabular-nums">
                      {pkg.tierScale}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#573A38]">
                      {pkg.introduction}
                    </p>

                    <dl className="mt-4 pt-4 border-t border-[#E8C9CC] space-y-2 text-xs">
                      <div>
                        <dt className="uppercase tracking-[0.1em] text-[#76152D]/75">
                          Suggested Occasions
                        </dt>
                        <dd className="mt-0.5 text-[#76152D] font-medium">
                          {pkg.suggestedOccasions.join(' · ')}
                        </dd>
                      </div>
                      <div>
                        <dt className="uppercase tracking-[0.1em] text-[#76152D]/75">
                          Customisation Options
                        </dt>
                        <dd className="mt-0.5 text-[#573A38]">{pkg.customisationNotes}</dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className="px-6 pb-6 space-y-3">
                  <p className="text-[11px] text-[#573A38]/75 border-t border-[#E8C9CC]/70 pt-3">
                    {pkg.illustrativeGuide}
                  </p>
                  <button
                    type="button"
                    onClick={() => onEnquirePackage(pkg)}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#B90826] hover:bg-[#76152D] text-white text-xs font-semibold tracking-[0.1em] uppercase transition-colors"
                  >
                    <span>Enquire About This Suite</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Visual Guide Note on Six Collection Families */}
      <section className="bg-white py-14 sm:py-20 px-5 sm:px-8 lg:px-12">
        <div className="max-w-[1320px] mx-auto">
          <IcingRibbonDivider className="w-full h-7 mb-10" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(COLLECTION_IDENTITY_NOTES).map(([family, description]) => (
              <div
                key={family}
                className="rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B90826]">
                    Collection Identity
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl text-[#76152D]">
                    The {family} Collection
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#573A38]">
                    {description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFamily(family);
                    window.scrollTo({ top: 360, behavior: 'smooth' });
                  }}
                  className="mt-4 self-start text-xs font-semibold tracking-[0.1em] uppercase text-[#B90826] hover:text-[#76152D] border-b border-[#B90826]/40 pb-0.5"
                >
                  Filter {family} Designs
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
