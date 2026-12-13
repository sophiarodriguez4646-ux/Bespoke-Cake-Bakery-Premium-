import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CAKE_STYLE_OPTIONS,
  FILLING_OPTIONS,
  FLAVOUR_PAIRINGS,
  FROSTING_OPTIONS,
  STUDIO_ASSETS,
  STUDIO_FAQS,
} from '../data/bakeryData';
import { CRAFT_PILLARS_8 } from '../data/expansionData';
import { calculatePortionEstimate } from '../utils/bakeryLogic';
import { StudioAssetPlate } from '../components/StudioAssetPlate';
import {
  ButtercreamSwirlDraw,
  FrostingSectionReveal,
  IcingRibbonDivider,
} from '../components/FrostingMotion';
import { FaqAccordion } from '../components/FaqAccordion';

interface BespokeCreationsPageProps {
  onStartCustomEnquiry: (prefill: {
    cakeFlavour?: string;
    cakeStyle?: string;
    servings?: number;
    designRequirements?: string;
  }) => void;
}

const ORDERING_STEPS = [
  {
    step: '01',
    title: 'Share Your Celebration Brief',
    detail:
      'Complete our Custom Cake Enquiry form with your date, estimated servings, preferred flavours, and moodboard or colour notes.',
  },
  {
    step: '02',
    title: 'Design Sketch & Quote',
    detail:
      'Our pastry designers respond within 48 hours with availability confirmation, a tailored tier sketch, and transparent pricing.',
  },
  {
    step: '03',
    title: 'Small-Batch Crafting',
    detail:
      'Sponges are baked fresh, layered with slow-simmered orchard compotes, chilled overnight, and hand-piped to finish.',
  },
  {
    step: '04',
    title: 'Collection or Venue Setup',
    detail:
      'Collect directly from our studio in chilled presentation packaging or arrange white-glove refrigerated venue delivery.',
  },
];

export function BespokeCreationsPage({
  onStartCustomEnquiry,
}: BespokeCreationsPageProps) {
  const [selectedFlavourId, setSelectedFlavourId] = useState(FLAVOUR_PAIRINGS[4].id);
  const [selectedFilling, setSelectedFilling] = useState<string>(FILLING_OPTIONS[4]);
  const [selectedFrosting, setSelectedFrosting] = useState<string>(FROSTING_OPTIONS[0]);
  const [selectedStyle, setSelectedStyle] = useState<string>(CAKE_STYLE_OPTIONS[0]);
  const [guestCount, setGuestCount] = useState(32);

  const activeFlavour =
    FLAVOUR_PAIRINGS.find((f) => f.id === selectedFlavourId) ?? FLAVOUR_PAIRINGS[0];
  const estimate = calculatePortionEstimate(guestCount);

  return (
    <div className="bg-[#FFF9F6]">
      {/* Bespoke Intro + Cross-Section Photo (Image 1 of 3) */}
      <section className="bg-white py-14 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <FrostingSectionReveal className="lg:col-span-6">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-3">
              Bespoke Creations
            </p>
            <h1 className="font-serif text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.06] text-[#76152D]">
              Composed layer by layer{' '}
              <span className="font-script text-[clamp(2.8rem,5vw,4.3rem)] text-[#B90826] font-normal block mt-1 leading-[0.88]">
                around your vision.
              </span>
            </h1>
            <p className="mt-5 text-base sm:text-[17px] leading-[1.78] text-[#573A38] max-w-[50ch]">
              Explore every element that shapes a custom cake—from light nut and vanilla
              sponges to tart orchard compotes, Swiss meringue finishes, and multi-tier
              architectural silhouettes.
            </p>
            <ButtercreamSwirlDraw className="w-40 h-11 mt-6" />
          </FrostingSectionReveal>

          <FrostingSectionReveal delay={0.08} className="lg:col-span-6">
            <div className="rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] p-3">
              <div className="aspect-[4/3] overflow-hidden rounded-lg">
                <StudioAssetPlate
                  asset={STUDIO_ASSETS.bespPistachioSlice}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3 px-2 pb-1 text-xs text-[#573A38]/85 flex justify-between gap-2">
                <span>Four-layer pistachio crumb with raspberry compote &amp; mascarpone</span>
                <span className="text-[#B90826] shrink-0">
                  {STUDIO_ASSETS.bespPistachioSlice.slotId}
                </span>
              </p>
            </div>
          </FrostingSectionReveal>
        </div>
      </section>

      {/* Interactive Flavour, Filling, Frosting & Tier Builder */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-2">
              Customisation Possibilities
            </p>
            <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.9rem)] leading-tight text-[#76152D]">
              Pair sponges, fillings, frostings &amp; silhouettes
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Interactive Configuration Controls */}
            <div className="lg:col-span-7 space-y-8 bg-white rounded-2xl border border-[#E8C9CC] p-6 sm:p-9">
              {/* Sponge & Pairing Selector */}
              <div>
                <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#76152D] mb-3">
                  1. Signature Sponge &amp; Flavour Pairings
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {FLAVOUR_PAIRINGS.map((flavour) => {
                    const active = flavour.id === selectedFlavourId;
                    return (
                      <button
                        key={flavour.id}
                        type="button"
                        onClick={() => setSelectedFlavourId(flavour.id)}
                        className={`text-left p-4 rounded-xl border transition-colors ${
                          active
                            ? 'bg-[#76152D] border-[#76152D] text-[#FFF9F6]'
                            : 'bg-[#FFF9F6] border-[#E8C9CC] text-[#573A38] hover:border-[#B90826]'
                        }`}
                      >
                        <p
                          className={`font-serif text-base font-medium ${
                            active ? 'text-white' : 'text-[#76152D]'
                          }`}
                        >
                          {flavour.name}
                        </p>
                        <p
                          className={`mt-1 text-xs ${
                            active ? 'text-[#F3D4D5]' : 'text-[#573A38]/85'
                          }`}
                        >
                          {flavour.seasonality}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Filling Preference */}
              <div className="pt-6 border-t border-[#E8C9CC]">
                <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#76152D] mb-3">
                  2. Compote &amp; Cream Fillings
                </h3>
                <div className="flex flex-wrap gap-2">
                  {FILLING_OPTIONS.map((filling) => {
                    const active = filling === selectedFilling;
                    return (
                      <button
                        key={filling}
                        type="button"
                        onClick={() => setSelectedFilling(filling)}
                        className={`px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors ${
                          active
                            ? 'bg-[#B90826] border-[#B90826] text-white'
                            : 'bg-[#FFF9F6] border-[#E8C9CC] text-[#573A38] hover:border-[#B90826]'
                        }`}
                      >
                        {filling}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Frosting & Finish */}
              <div className="pt-6 border-t border-[#E8C9CC]">
                <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#76152D] mb-3">
                  3. Frosting &amp; Exterior Finish
                </h3>
                <div className="flex flex-wrap gap-2">
                  {FROSTING_OPTIONS.map((frosting) => {
                    const active = frosting === selectedFrosting;
                    return (
                      <button
                        key={frosting}
                        type="button"
                        onClick={() => setSelectedFrosting(frosting)}
                        className={`px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors ${
                          active
                            ? 'bg-[#B90826] border-[#B90826] text-white'
                            : 'bg-[#FFF9F6] border-[#E8C9CC] text-[#573A38] hover:border-[#B90826]'
                        }`}
                      >
                        {frosting}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Shape & Style + Guest Count Slider */}
              <div className="pt-6 border-t border-[#E8C9CC] grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="bespoke-style-select"
                    className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#76152D] mb-2"
                  >
                    4. Silhouette &amp; Decoration Style
                  </label>
                  <select
                    id="bespoke-style-select"
                    value={selectedStyle}
                    onChange={(e) => setSelectedStyle(e.target.value)}
                    className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] focus:outline-none focus:border-[#B90826]"
                  >
                    {CAKE_STYLE_OPTIONS.map((style) => (
                      <option key={style} value={style}>
                        {style}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold tracking-[0.12em] uppercase text-[#76152D] mb-2">
                    <label htmlFor="bespoke-guests-range">5. Approximate Guests</label>
                    <span className="tabular-nums text-[#B90826]">{guestCount} guests</span>
                  </div>
                  <input
                    id="bespoke-guests-range"
                    type="range"
                    min={8}
                    max={140}
                    step={2}
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full accent-[#B90826] cursor-pointer h-2 bg-[#F3D4D5] rounded-lg mt-2"
                  />
                  <p className="mt-2 text-xs text-[#573A38]/85 tabular-nums">
                    Suggested: {estimate.tierLabel} · ~{estimate.minWeightKg}–{estimate.maxWeightKg} kg
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Live Summary + Visual Studies (Images 2 & 3 of 3) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-[#B90826]/30 bg-white p-6 sm:p-8">
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#B90826]">
                  Your Custom Specification
                </p>
                <h3 className="mt-2 font-serif text-2xl text-[#76152D]">
                  {activeFlavour.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#573A38]">
                  {activeFlavour.note}
                </p>

                <dl className="mt-5 pt-5 border-t border-[#E8C9CC] space-y-3 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#573A38]/75">Filling</dt>
                    <dd className="font-medium text-[#76152D] text-right">{selectedFilling}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#573A38]/75">Frosting</dt>
                    <dd className="font-medium text-[#76152D] text-right">{selectedFrosting}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#573A38]/75">Design Style</dt>
                    <dd className="font-medium text-[#76152D] text-right">{selectedStyle}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#573A38]/75">Scale</dt>
                    <dd className="font-medium text-[#76152D] text-right tabular-nums">
                      {estimate.tierLabel} (~{guestCount} guests)
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() =>
                    onStartCustomEnquiry({
                      cakeFlavour: activeFlavour.name,
                      cakeStyle: selectedStyle,
                      servings: guestCount,
                      designRequirements: `Custom composition: ${activeFlavour.name} with ${selectedFilling} and ${selectedFrosting}, styled as ${selectedStyle}.`,
                    })
                  }
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#B90826] hover:bg-[#76152D] text-white text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
                >
                  <span>Carry This Into Enquiry</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-[#E8C9CC] overflow-hidden aspect-[4/3] bg-white">
                  <StudioAssetPlate asset={STUDIO_ASSETS.bespFrostingSwatches} showShootTag />
                </div>
                <div className="rounded-xl border border-[#E8C9CC] overflow-hidden aspect-[4/3] bg-white">
                  <StudioAssetPlate asset={STUDIO_ASSETS.bespTierArchitecture} showShootTag />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Eight Pillars of Bespoke Cake Craftsmanship */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-2xl mb-11">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-2">
              Studio Craftsmanship Standards
            </p>
            <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.85rem)] leading-tight text-[#76152D]">
              Eight disciplines behind every tiered sculpture
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CRAFT_PILLARS_8.map((pillar) => (
              <article
                key={pillar.index}
                className="rounded-xl border border-[#E8C9CC] bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-serif text-xl text-[#B90826] tabular-nums">
                    {pillar.index}
                  </span>
                  <h3 className="mt-2.5 font-serif text-lg text-[#76152D]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#573A38]">
                    {pillar.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Step-by-Step Ordering Process */}
      <section className="bg-white py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-2">
              The Ordering Journey
            </p>
            <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.9rem)] leading-tight text-[#76152D]">
              From initial sketch to celebration table
            </h2>
          </div>

          <IcingRibbonDivider className="w-full h-7 mb-10" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ORDERING_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] p-6"
              >
                <span className="font-serif text-2xl text-[#B90826] tabular-nums">
                  {item.step}
                </span>
                <h3 className="mt-3 font-serif text-xl text-[#76152D]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#573A38]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-16 sm:py-20 px-5 sm:px-8 lg:px-12">
        <div className="max-w-[960px] mx-auto">
          <FaqAccordion items={STUDIO_FAQS} />
        </div>
      </section>
    </div>
  );
}
