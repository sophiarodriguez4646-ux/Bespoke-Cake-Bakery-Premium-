import { Printer, ArrowRight } from 'lucide-react';
import {
  CAKE_CARE_TOPICS,
  CARE_GALLERY_ASSETS,
  EXPANSION_STUDIO_ASSETS,
  MULTI_TIER_CUTTING_STEPS,
} from '../data/expansionData';
import { PageRoute } from '../utils/bakeryLogic';
import { StudioAssetPlate } from '../components/StudioAssetPlate';
import { FrostingSectionReveal, IcingRibbonDivider } from '../components/FrostingMotion';

interface CakeCareGuidePageProps {
  onNavigate: (route: PageRoute, hashTarget?: string) => void;
}

export function CakeCareGuidePage({ onNavigate }: CakeCareGuidePageProps) {
  return (
    <div className="bg-[#FFF9F6] min-h-screen">
      {/* Header Split + Slicing Hero Photography */}
      <section className="bg-white py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <FrostingSectionReveal className="lg:col-span-6">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-3">
              Cake Care &amp; Serving Guide
            </p>
            <h1 className="font-serif text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.06] text-[#76152D]">
              Keep every layer{' '}
              <span className="font-script text-[clamp(2.8rem,4.9vw,4.3rem)] text-[#B90826] font-normal block mt-1 leading-[0.88]">
                silky &amp; celebration-ready.
              </span>
            </h1>
            <p className="mt-5 text-base sm:text-[17px] leading-[1.75] text-[#573A38] max-w-[52ch]">
              Practical studio guidance for transporting, refrigerating, tempering,
              displaying, and cleanly slicing handcrafted buttercream and multi-tier cakes.
              Always follow the specific batch care card accompanying your finished cake.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4 no-print">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#B90826] hover:bg-[#76152D] text-white text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Print Care Summary</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/faqs')}
                className="px-6 py-3.5 rounded-full border border-[#E8C9CC] hover:border-[#B90826] text-[#76152D] text-xs font-semibold tracking-[0.1em] uppercase transition-colors"
              >
                Read Care FAQs
              </button>
            </div>
          </FrostingSectionReveal>

          <FrostingSectionReveal delay={0.08} className="lg:col-span-6">
            <div className="rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] p-3">
              <div className="aspect-[4/3] overflow-hidden rounded-lg">
                <StudioAssetPlate
                  asset={EXPANSION_STUDIO_ASSETS.careCleanSlicing}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3 px-2 pb-1 text-xs text-[#573A38]/85 flex justify-between gap-2">
                <span>Tempering buttercream to room velvet yields clean satin slices</span>
                <span className="text-[#B90826] shrink-0">
                  {EXPANSION_STUDIO_ASSETS.careCleanSlicing.slotId}
                </span>
              </p>
            </div>
          </FrostingSectionReveal>
        </div>
      </section>

      {/* 8 Detailed Care Topics Grid */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-2">
              Eight Essential Care Pillars
            </p>
            <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.85rem)] leading-tight text-[#76152D]">
              From studio collection to final slice preservation
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {CAKE_CARE_TOPICS.map((topic) => (
              <article
                key={topic.id}
                className="rounded-2xl border border-[#E8C9CC] bg-white p-7 sm:p-8 flex flex-col justify-between print-care-sheet"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E8C9CC]">
                    <span className="font-serif text-2xl text-[#B90826] tabular-nums">
                      {topic.number}
                    </span>
                    <span className="text-xs font-medium text-[#76152D]/80">
                      {topic.headlineNote}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl text-[#76152D]">{topic.title}</h3>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#573A38]">
                    {topic.guidancePoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span className="text-[#B90826] font-semibold mt-0.5" aria-hidden="true">
                          ·
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E8C9CC] text-xs text-[#76152D]">
                  <strong className="uppercase tracking-[0.1em] text-[#B90826]">
                    Studio Note:
                  </strong>{' '}
                  {topic.cautionNote}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Illustrated Step-by-Step Multi-Tier Cutting Diagram */}
      <section className="bg-white py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 bg-[#FFF9F6] rounded-2xl border border-[#E8C9CC] p-6 sm:p-8 text-center print-care-sheet">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B90826] mb-3">
                Clean Parallel Cutting Grid
              </p>
              <svg
                viewBox="0 0 240 240"
                fill="none"
                className="w-56 h-56 mx-auto"
                aria-label="Top-down grid diagram showing parallel rows for slicing a round tiered cake evenly"
              >
                <circle
                  cx="120"
                  cy="120"
                  r="96"
                  fill="#FFF9F6"
                  stroke="#76152D"
                  strokeWidth="2"
                />
                <circle
                  cx="120"
                  cy="120"
                  r="88"
                  stroke="#D98D9B"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                {/* Parallel horizontal cut lines */}
                <line x1="42" y1="68" x2="198" y2="68" stroke="#B90826" strokeWidth="1.4" />
                <line x1="28" y1="102" x2="212" y2="102" stroke="#B90826" strokeWidth="1.4" />
                <line x1="28" y1="138" x2="212" y2="138" stroke="#B90826" strokeWidth="1.4" />
                <line x1="42" y1="172" x2="198" y2="172" stroke="#B90826" strokeWidth="1.4" />
                {/* Cross-cut vertical lines */}
                <line x1="72" y1="36" x2="72" y2="204" stroke="#76152D" strokeWidth="1.1" strokeDasharray="3 3" />
                <line x1="120" y1="24" x2="120" y2="216" stroke="#76152D" strokeWidth="1.1" strokeDasharray="3 3" />
                <line x1="168" y1="36" x2="168" y2="204" stroke="#76152D" strokeWidth="1.1" strokeDasharray="3 3" />
              </svg>
              <p className="mt-4 text-xs leading-relaxed text-[#573A38]">
                Parallel 1-inch rows yield far cleaner, taller portions than traditional
                triangular wedges.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-2">
                  Tiered Slicing Sequence
                </p>
                <h2 className="font-serif text-[clamp(1.85rem,3.2vw,2.75rem)] leading-tight text-[#76152D]">
                  How to serve a multi-tier cake smoothly
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {MULTI_TIER_CUTTING_STEPS.map((step) => (
                  <div
                    key={step.step}
                    className="rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] p-5"
                  >
                    <span className="font-serif text-xl text-[#B90826] tabular-nums">
                      {step.step}
                    </span>
                    <h3 className="mt-2 font-serif text-lg text-[#76152D]">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#573A38]">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <IcingRibbonDivider className="w-full h-7 my-14 no-print" />

          {/* 3-Plate Photographic Care Gallery (Hero displays BB-PHOTO-50) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 no-print">
            {CARE_GALLERY_ASSETS.slice(1).map((asset) => (
              <div
                key={asset.slotId}
                className="rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] overflow-hidden"
              >
                <div className="aspect-[4/3] border-b border-[#E8C9CC]">
                  <StudioAssetPlate asset={asset} showShootTag />
                </div>
                <div className="p-4">
                  <p className="font-serif text-base text-[#76152D]">{asset.title}</p>
                  <p className="mt-1 text-xs text-[#573A38]">{asset.stylingNote}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Printable Quick-Reference Summary Card + Contact Fallback */}
      <section className="py-14 sm:py-18 px-5 sm:px-8 lg:px-12">
        <div className="max-w-[960px] mx-auto rounded-2xl border border-[#E8C9CC] bg-white p-7 sm:p-10 print-care-sheet">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E8C9CC]">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#B90826]">
                Printable Host &amp; Venue Checklist
              </p>
              <h2 className="mt-1 font-serif text-2xl text-[#76152D]">
                Celebration Day Cake Care Card
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact', 'general-contact')}
              className="no-print inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B90826] hover:bg-[#76152D] text-white text-xs font-semibold tracking-[0.1em] uppercase transition-colors self-start"
            >
              <span>Ask About Care or Delivery</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#573A38]">
            <li>
              <strong className="text-[#76152D]">1. Level Transport:</strong> Carry box from
              the bottom on a flat chilled vehicle floor—never on sloped seats.
            </li>
            <li>
              <strong className="text-[#76152D]">2. Cold Storage:</strong> Refrigerate boxed
              buttercream cakes cleanly per your bakery collection sheet.
            </li>
            <li>
              <strong className="text-[#76152D]">3. Room Tempering:</strong> Allow 60–90
              minutes at cool indoor room temperature before slicing.
            </li>
            <li>
              <strong className="text-[#76152D]">4. Hot Blade Clean Cuts:</strong> Unstack
              tiers, lift out internal dowels, and slice with a dry hot knife.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
