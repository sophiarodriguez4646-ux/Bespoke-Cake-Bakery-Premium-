import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { EXPANSION_STUDIO_ASSETS, OUR_PROCESS_STAGES } from '../data/expansionData';
import { PageRoute } from '../utils/bakeryLogic';
import { StudioAssetPlate } from '../components/StudioAssetPlate';
import {
  ButtercreamSwirlDraw,
  FrostingSectionReveal,
  IcingRibbonDivider,
} from '../components/FrostingMotion';

interface OurProcessPageProps {
  onNavigate: (route: PageRoute, hashTarget?: string) => void;
}

export function OurProcessPage({ onNavigate }: OurProcessPageProps) {
  const [focusedStageIdx, setFocusedStageIdx] = useState(0);
  const focusedStage = OUR_PROCESS_STAGES[focusedStageIdx] ?? OUR_PROCESS_STAGES[0];

  return (
    <div className="bg-[#FFF9F6] min-h-screen">
      {/* Editorial Hero Split */}
      <section className="bg-white py-14 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <FrostingSectionReveal className="lg:col-span-6">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-3">
              Our Commissioning Process
            </p>
            <h1 className="font-serif text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.06] text-[#76152D]">
              From first sketch{' '}
              <span className="font-script text-[clamp(2.8rem,4.9vw,4.3rem)] text-[#B90826] font-normal block mt-1 leading-[0.88]">
                to final slice.
              </span>
            </h1>
            <p className="mt-5 text-base sm:text-[17px] leading-[1.75] text-[#573A38] max-w-[52ch]">
              Commissioning a luxury custom cake should feel calm, transparent, and
              inspiring. Follow every stage of how our studio takes your celebration from
              initial enquiry and tasting through small-batch crafting and venue placement.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/contact', 'custom-cake')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#B90826] hover:bg-[#76152D] text-white text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
              >
                <span>Begin Stage 01: Initial Enquiry</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/cake-design-studio')}
                className="px-6 py-3.5 rounded-full border border-[#E8C9CC] hover:border-[#B90826] text-[#76152D] text-xs font-semibold tracking-[0.1em] uppercase transition-colors"
              >
                Open Design Studio
              </button>
            </div>
            <ButtercreamSwirlDraw className="w-40 h-11 mt-6" />
          </FrostingSectionReveal>

          <FrostingSectionReveal delay={0.08} className="lg:col-span-6">
            <div className="rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] p-3">
              <div className="aspect-[4/3] overflow-hidden rounded-lg">
                <StudioAssetPlate
                  asset={EXPANSION_STUDIO_ASSETS.procPipingCraft}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3 px-2 pb-1 text-xs text-[#573A38]/85 flex justify-between gap-2">
                <span>Hand-piping Swiss meringue shell swags beside studio sketchbooks</span>
                <span className="text-[#B90826] shrink-0">
                  {EXPANSION_STUDIO_ASSETS.procPipingCraft.slotId}
                </span>
              </p>
            </div>
          </FrostingSectionReveal>
        </div>
      </section>

      {/* Interactive Horizontal Stage Selector (Desktop & Tablet) */}
      <section className="py-12 sm:py-16 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-2xl mb-8">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-2">
              Interactive Stage Spotlight
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3.2vw,2.75rem)] leading-tight text-[#76152D]">
              Inspect each milestone along the timeline
            </h2>
          </div>

          <div
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 mb-8"
            role="tablist"
            aria-label="Select commissioning stage"
          >
            {OUR_PROCESS_STAGES.map((stage, idx) => {
              const active = focusedStageIdx === idx;
              return (
                <button
                  key={stage.number}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFocusedStageIdx(idx)}
                  className={`p-3.5 rounded-xl border text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] ${
                    active
                      ? 'bg-[#76152D] border-[#76152D] text-white'
                      : 'bg-white border-[#E8C9CC] text-[#76152D] hover:border-[#B90826]'
                  }`}
                >
                  <span
                    className={`block font-serif text-base tabular-nums ${
                      active ? 'text-[#F3D4D5]' : 'text-[#B90826]'
                    }`}
                  >
                    {stage.number}
                  </span>
                  <span className="mt-1 block text-xs font-semibold leading-snug">
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Highlighted Stage Panel */}
          <div className="rounded-2xl border border-[#E8C9CC] bg-white p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="font-serif text-2xl text-[#B90826] tabular-nums">
                  Stage {focusedStage.number}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-[#76152D] font-medium">
                  {focusedStage.timingHint}
                </span>
              </div>
              <h3 className="font-serif text-3xl text-[#76152D]">{focusedStage.title}</h3>
              <p className="text-[15px] sm:text-base leading-[1.75] text-[#573A38]">
                {focusedStage.explanation}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E8C9CC]">
                <div className="rounded-xl bg-[#FFF9F6] border border-[#E8C9CC] p-4">
                  <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#B90826]">
                    What You Provide
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#573A38]">
                    {focusedStage.customerProvides}
                  </p>
                </div>
                <div className="rounded-xl bg-[#FFF9F6] border border-[#E8C9CC] p-4">
                  <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#76152D]">
                    What Happens in Studio
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#573A38]">
                    {focusedStage.studioAction}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[#E8C9CC]">
                <StudioAssetPlate asset={focusedStage.asset} showShootTag />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 7-Stage Vertical Timeline (Great on Mobile & Reading Flow) */}
      <section className="bg-white py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1160px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-2">
              Complete Seven-Stage Guide
            </p>
            <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.85rem)] leading-tight text-[#76152D]">
              Every step of your commission in detail
            </h2>
          </div>

          <IcingRibbonDivider className="w-full h-7 mb-12" />

          <div className="space-y-8">
            {OUR_PROCESS_STAGES.map((stage, index) => (
              <article
                key={stage.number}
                className="rounded-2xl border border-[#E8C9CC] bg-[#FFF9F6] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center"
              >
                <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center gap-3 text-xs text-[#573A38]/85">
                    <span className="font-serif text-xl text-[#B90826] tabular-nums">
                      {stage.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{stage.timingHint}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#76152D]">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.75] text-[#573A38]">
                    {stage.explanation}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#E8C9CC] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="uppercase tracking-[0.12em] font-semibold text-[#B90826]">
                        Client Input
                      </p>
                      <p className="mt-1 text-sm text-[#573A38] leading-relaxed">
                        {stage.customerProvides}
                      </p>
                    </div>
                    <div>
                      <p className="uppercase tracking-[0.12em] font-semibold text-[#76152D]">
                        Studio Craft
                      </p>
                      <p className="mt-1 text-sm text-[#573A38] leading-relaxed">
                        {stage.studioAction}
                      </p>
                    </div>
                  </div>
                </div>

                <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  {stage.number === '03' || stage.number === '04' || stage.number === '06' ? (
                    <div className="rounded-xl border border-[#E8C9CC] bg-white p-6 space-y-3">
                      <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B90826]">
                        Stage {stage.number} · Studio Deliverable
                      </p>
                      <p className="font-serif text-xl text-[#76152D]">
                        {stage.number === '03' && 'Hand-Drawn Elevation & Palette Board'}
                        {stage.number === '04' && 'Multi-Tier Sponge & Compote Allocation'}
                        {stage.number === '06' && '48–72 Hour Small-Batch Schedule'}
                      </p>
                      <p className="text-sm leading-relaxed text-[#573A38]">
                        {stage.number === '03' &&
                          'Includes tier diameters, pedestal clearance, custom icing swatches, and botanical placement map.'}
                        {stage.number === '04' &&
                          'Allows distinct flavour pairings across upper and lower tiers with allergen notes locked per batch.'}
                        {stage.number === '06' &&
                          'Freshly baked sponges, copper-pan berry reductions, overnight cold stabilization, and hand-piped finish.'}
                      </p>
                    </div>
                  ) : (
                    <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[#E8C9CC] bg-white">
                      <StudioAssetPlate asset={stage.asset} showShootTag />
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final Process Enquiry CTA */}
      <section className="bg-[#76152D] text-[#FFF9F6] py-14 sm:py-20 px-5 sm:px-8 lg:px-12 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-[clamp(1.9rem,3.5vw,2.9rem)] leading-tight">
            Ready to start Stage 01 for your celebration?
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#F3D4D5] leading-relaxed">
            Share your celebration date and inspiration via our structured enquiry form,
            or request a wedding consultation.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/contact', 'custom-cake')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#B90826] hover:bg-[#FFF9F6] hover:text-[#76152D] text-white text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
            >
              <span>Submit Custom Cake Enquiry</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact', 'wedding-consultation')}
              className="px-7 py-3.5 rounded-full border border-[#D98D9B] hover:bg-[#FFF9F6] hover:text-[#76152D] text-[#FFF9F6] text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
            >
              Book Wedding Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
