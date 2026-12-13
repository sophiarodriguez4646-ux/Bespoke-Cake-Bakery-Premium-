import { useState } from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import {
  CAKE_STYLE_OPTIONS,
  FILLING_OPTIONS,
  FLAVOUR_PAIRINGS,
  FROSTING_OPTIONS,
  OCCASION_OPTIONS,
  TIER_OPTIONS,
} from '../data/bakeryData';
import {
  DESIGN_STUDIO_PALETTES,
  DESIGN_STUDIO_PREVIEW_GALLERY,
  DESIGN_STUDIO_SHAPES,
  EXPANDED_FLAVOUR_CATALOG,
} from '../data/expansionData';
import {
  DesignStudioConfig,
  buildDesignStudioBriefSummary,
  calculatePortionEstimate,
} from '../utils/bakeryLogic';
import { StudioAssetPlate } from '../components/StudioAssetPlate';
import { FrostingSectionReveal, IcingRibbonDivider } from '../components/FrostingMotion';

interface CakeDesignStudioPageProps {
  onTransferDesignToEnquiry: (prefill: {
    occasion: string;
    cakeFlavour: string;
    fillingPreference: string;
    frostingPreference: string;
    colourPalette: string;
    cakeStyle: string;
    tierCount: string;
    servings: number;
    designRequirements: string;
  }) => void;
}

const STUDIO_STEPS = [
  { id: 1, shortLabel: '01 · Occasion' },
  { id: 2, shortLabel: '02 · Shape' },
  { id: 3, shortLabel: '03 · Tiers' },
  { id: 4, shortLabel: '04 · Palette' },
  { id: 5, shortLabel: '05 · Frosting' },
  { id: 6, shortLabel: '06 · Decoration' },
  { id: 7, shortLabel: '07 · Flavour' },
  { id: 8, shortLabel: '08 · Servings' },
] as const;

export function CakeDesignStudioPage({
  onTransferDesignToEnquiry,
}: CakeDesignStudioPageProps) {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [config, setConfig] = useState<DesignStudioConfig>({
    occasion: OCCASION_OPTIONS[1],
    shape: DESIGN_STUDIO_SHAPES[0].name,
    tierCount: TIER_OPTIONS[3],
    colourPalette: DESIGN_STUDIO_PALETTES[0].name,
    frostingStyle: FROSTING_OPTIONS[1],
    decorationStyle: CAKE_STYLE_OPTIONS[0],
    cakeFlavour: FLAVOUR_PAIRINGS[0].name,
    fillingPreference: FILLING_OPTIONS[0],
    servings: 60,
  });

  const selectedShapeObj =
    DESIGN_STUDIO_SHAPES.find((s) => s.name === config.shape) ??
    DESIGN_STUDIO_SHAPES[0];
  const selectedPaletteObj =
    DESIGN_STUDIO_PALETTES.find((p) => p.name === config.colourPalette) ??
    DESIGN_STUDIO_PALETTES[0];
  const portionEstimate = calculatePortionEstimate(config.servings);

  const numericTierCount = config.tierCount.startsWith('Single')
    ? 1
    : config.tierCount.startsWith('Extended')
      ? 1
      : config.tierCount.startsWith('Two')
        ? 2
        : config.tierCount.startsWith('Three')
          ? 3
          : 4;

  const handleReset = () => {
    setConfig({
      occasion: OCCASION_OPTIONS[1],
      shape: DESIGN_STUDIO_SHAPES[0].name,
      tierCount: TIER_OPTIONS[3],
      colourPalette: DESIGN_STUDIO_PALETTES[0].name,
      frostingStyle: FROSTING_OPTIONS[1],
      decorationStyle: CAKE_STYLE_OPTIONS[0],
      cakeFlavour: FLAVOUR_PAIRINGS[0].name,
      fillingPreference: FILLING_OPTIONS[0],
      servings: 60,
    });
    setActiveStep(1);
  };

  const handleTransfer = () => {
    const matchedMenuFlavour = FLAVOUR_PAIRINGS.some(
      (f) => f.name === config.cakeFlavour,
    )
      ? config.cakeFlavour
      : 'Custom Flavour Blend (Specify below)';

    onTransferDesignToEnquiry({
      occasion: config.occasion,
      cakeFlavour: matchedMenuFlavour,
      fillingPreference: config.fillingPreference,
      frostingPreference: config.frostingStyle,
      colourPalette: config.colourPalette,
      cakeStyle: config.decorationStyle,
      tierCount: config.tierCount,
      servings: config.servings,
      designRequirements: buildDesignStudioBriefSummary(config),
    });
  };

  return (
    <div className="bg-[#FFF9F6] min-h-screen">
      {/* Studio Intro Header */}
      <section className="bg-white py-14 sm:py-18 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-3">
              The Cake Design Studio
            </p>
            <h1 className="font-serif text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.06] text-[#76152D]">
              Compose your cake{' '}
              <span className="font-script text-[clamp(2.8rem,4.9vw,4.3rem)] text-[#B90826] font-normal pl-1">
                step by step.
              </span>
            </h1>
          </div>
          <p className="lg:col-span-5 text-[15px] leading-[1.7] text-[#573A38]">
            Walk through all eight studio decisions—from celebration occasion and cake
            shape to colour palette, frosting, decoration style, flavour, and guest
            servings—then transfer your specification straight into your enquiry brief.
          </p>
        </div>

        {/* 8-Step Horizontal Progress Switcher */}
        <div
          className="max-w-[1320px] mx-auto mt-9 pt-6 border-t border-[#E8C9CC] flex flex-wrap gap-2"
          role="tablist"
          aria-label="Cake design studio configuration steps"
        >
          {STUDIO_STEPS.map((s) => {
            const active = activeStep === s.id;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveStep(s.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold tracking-[0.06em] uppercase border transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] ${
                  active
                    ? 'bg-[#B90826] border-[#B90826] text-white'
                    : 'bg-[#FFF9F6] border-[#E8C9CC] text-[#76152D] hover:border-[#B90826]'
                }`}
              >
                {s.shortLabel}
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Two-Column Configurator + Live Studio Preview */}
      <section className="py-12 sm:py-16 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 7 Cols: Interactive 8-Step Configuration */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E8C9CC] p-6 sm:p-9 space-y-6">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E8C9CC]">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B90826]">
                  Step {activeStep} of 8
                </p>
                <h2 className="mt-1 font-serif text-2xl sm:text-3xl text-[#76152D]">
                  {activeStep === 1 && 'Select Your Occasion'}
                  {activeStep === 2 && 'Select Cake Shape'}
                  {activeStep === 3 && 'Select Number of Tiers'}
                  {activeStep === 4 && 'Select Colour Palette'}
                  {activeStep === 5 && 'Select Frosting Style'}
                  {activeStep === 6 && 'Select Decoration Style'}
                  {activeStep === 7 && 'Select Flavour & Filling'}
                  {activeStep === 8 && 'Select Approximate Serving Size'}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#76152D]/80 hover:text-[#B90826] shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            {/* Step 1: Occasion */}
            {activeStep === 1 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {OCCASION_OPTIONS.map((occasion) => {
                  const selected = config.occasion === occasion;
                  return (
                    <button
                      key={occasion}
                      type="button"
                      onClick={() => setConfig((p) => ({ ...p, occasion }))}
                      className={`p-4 rounded-xl border text-left flex items-center justify-between transition-colors ${
                        selected
                          ? 'bg-[#76152D] border-[#76152D] text-white'
                          : 'bg-[#FFF9F6] border-[#E8C9CC] text-[#76152D] hover:border-[#B90826]'
                      }`}
                    >
                      <span className="font-serif text-lg">{occasion}</span>
                      {selected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Step 2: Shape */}
            {activeStep === 2 && (
              <div className="grid grid-cols-1 gap-3.5">
                {DESIGN_STUDIO_SHAPES.map((shape) => {
                  const selected = config.shape === shape.name;
                  return (
                    <button
                      key={shape.id}
                      type="button"
                      onClick={() => setConfig((p) => ({ ...p, shape: shape.name }))}
                      className={`p-4 sm:p-5 rounded-xl border text-left transition-colors ${
                        selected
                          ? 'bg-[#76152D] border-[#76152D] text-white'
                          : 'bg-[#FFF9F6] border-[#E8C9CC] text-[#573A38] hover:border-[#B90826]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-serif text-xl ${
                            selected ? 'text-white' : 'text-[#76152D]'
                          }`}
                        >
                          {shape.name}
                        </span>
                        {selected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                      </div>
                      <p
                        className={`mt-1.5 text-sm ${
                          selected ? 'text-[#F3D4D5]' : 'text-[#573A38]'
                        }`}
                      >
                        {shape.note}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Step 3: Tiers */}
            {activeStep === 3 && (
              <div className="grid grid-cols-1 gap-3">
                {TIER_OPTIONS.map((tier) => {
                  const selected = config.tierCount === tier;
                  return (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setConfig((p) => ({ ...p, tierCount: tier }))}
                      className={`p-4 rounded-xl border text-left flex items-center justify-between transition-colors ${
                        selected
                          ? 'bg-[#76152D] border-[#76152D] text-white'
                          : 'bg-[#FFF9F6] border-[#E8C9CC] text-[#76152D] hover:border-[#B90826]'
                      }`}
                    >
                      <span className="font-medium text-sm sm:text-base">{tier}</span>
                      {selected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Step 4: Colour Palette */}
            {activeStep === 4 && (
              <div className="grid grid-cols-1 gap-3.5">
                {DESIGN_STUDIO_PALETTES.map((palette) => {
                  const selected = config.colourPalette === palette.name;
                  return (
                    <button
                      key={palette.id}
                      type="button"
                      onClick={() =>
                        setConfig((p) => ({ ...p, colourPalette: palette.name }))
                      }
                      className={`p-4 sm:p-5 rounded-xl border text-left transition-colors ${
                        selected
                          ? 'bg-[#76152D] border-[#76152D] text-white'
                          : 'bg-[#FFF9F6] border-[#E8C9CC] text-[#573A38] hover:border-[#B90826]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="flex -space-x-1.5" aria-hidden="true">
                            {palette.swatches.map((hex) => (
                              <span
                                key={hex}
                                className="w-6 h-6 rounded-full border border-[#E8C9CC]"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </div>
                          <span
                            className={`font-serif text-lg ${
                              selected ? 'text-white' : 'text-[#76152D]'
                            }`}
                          >
                            {palette.name}
                          </span>
                        </div>
                        {selected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                      </div>
                      <p
                        className={`mt-2 text-xs ${
                          selected ? 'text-[#F3D4D5]' : 'text-[#573A38]'
                        }`}
                      >
                        {palette.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Step 5: Frosting Style */}
            {activeStep === 5 && (
              <div className="grid grid-cols-1 gap-3">
                {FROSTING_OPTIONS.map((frosting) => {
                  const selected = config.frostingStyle === frosting;
                  return (
                    <button
                      key={frosting}
                      type="button"
                      onClick={() => setConfig((p) => ({ ...p, frostingStyle: frosting }))}
                      className={`p-4 rounded-xl border text-left flex items-center justify-between transition-colors ${
                        selected
                          ? 'bg-[#76152D] border-[#76152D] text-white'
                          : 'bg-[#FFF9F6] border-[#E8C9CC] text-[#76152D] hover:border-[#B90826]'
                      }`}
                    >
                      <span className="font-medium text-sm sm:text-base">{frosting}</span>
                      {selected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Step 6: Decoration Style */}
            {activeStep === 6 && (
              <div className="grid grid-cols-1 gap-3">
                {CAKE_STYLE_OPTIONS.map((style) => {
                  const selected = config.decorationStyle === style;
                  return (
                    <button
                      key={style}
                      type="button"
                      onClick={() => setConfig((p) => ({ ...p, decorationStyle: style }))}
                      className={`p-4 rounded-xl border text-left flex items-center justify-between transition-colors ${
                        selected
                          ? 'bg-[#76152D] border-[#76152D] text-white'
                          : 'bg-[#FFF9F6] border-[#E8C9CC] text-[#76152D] hover:border-[#B90826]'
                      }`}
                    >
                      <span className="font-medium text-sm sm:text-base">{style}</span>
                      {selected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Step 7: Flavour & Filling */}
            {activeStep === 7 && (
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#76152D] mb-3">
                    Select Sponge &amp; Signature Pairing
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {EXPANDED_FLAVOUR_CATALOG.slice(0, 8).map((flav) => {
                      const selected = config.cakeFlavour === flav.name;
                      return (
                        <button
                          key={flav.id}
                          type="button"
                          onClick={() =>
                            setConfig((p) => ({ ...p, cakeFlavour: flav.name }))
                          }
                          className={`p-4 rounded-xl border text-left transition-colors ${
                            selected
                              ? 'bg-[#76152D] border-[#76152D] text-white'
                              : 'bg-[#FFF9F6] border-[#E8C9CC] text-[#573A38] hover:border-[#B90826]'
                          }`}
                        >
                          <p
                            className={`font-serif text-base ${
                              selected ? 'text-white' : 'text-[#76152D]'
                            }`}
                          >
                            {flav.name}
                          </p>
                          <p
                            className={`mt-1 text-xs ${
                              selected ? 'text-[#F3D4D5]' : 'text-[#573A38]/80'
                            }`}
                          >
                            {flav.subtitle}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-5 border-t border-[#E8C9CC]">
                  <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#76152D] mb-3">
                    Interior Filling Focus
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {FILLING_OPTIONS.map((filling) => {
                      const selected = config.fillingPreference === filling;
                      return (
                        <button
                          key={filling}
                          type="button"
                          onClick={() =>
                            setConfig((p) => ({ ...p, fillingPreference: filling }))
                          }
                          className={`px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors ${
                            selected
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
              </div>
            )}

            {/* Step 8: Approximate Serving Size */}
            {activeStep === 8 && (
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between text-sm font-semibold text-[#76152D] mb-3">
                    <label htmlFor="design-studio-servings">
                      Approximate Guest Count
                    </label>
                    <span className="font-serif text-2xl text-[#B90826] tabular-nums">
                      {config.servings} servings
                    </span>
                  </div>
                  <input
                    id="design-studio-servings"
                    type="range"
                    min={10}
                    max={160}
                    step={5}
                    value={config.servings}
                    onChange={(e) =>
                      setConfig((p) => ({ ...p, servings: Number(e.target.value) }))
                    }
                    className="w-full accent-[#B90826] cursor-pointer h-2 bg-[#F3D4D5] rounded-lg"
                  />
                  <div className="mt-4 flex flex-wrap gap-2">
                    {[14, 28, 45, 75, 110, 140].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setConfig((p) => ({ ...p, servings: preset }))}
                        className={`px-3.5 py-1.5 rounded-full border text-xs font-medium tabular-nums ${
                          config.servings === preset
                            ? 'bg-[#76152D] border-[#76152D] text-white'
                            : 'bg-[#FFF9F6] border-[#E8C9CC] text-[#76152D]'
                        }`}
                      >
                        {preset} guests
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] p-5 text-sm space-y-2">
                  <p className="font-serif text-lg text-[#76152D]">
                    Studio Proportion Guide
                  </p>
                  <p className="text-[#573A38] tabular-nums">
                    Recommended tier silhouette for {config.servings} guests:{' '}
                    <strong className="text-[#76152D]">{portionEstimate.tierLabel}</strong>{' '}
                    (estimated {portionEstimate.minWeightKg} – {portionEstimate.maxWeightKg} kg).
                  </p>
                </div>
              </div>
            )}

            {/* Step Prev / Next Controls */}
            <div className="pt-6 border-t border-[#E8C9CC] flex items-center justify-between gap-4">
              <button
                type="button"
                disabled={activeStep === 1}
                onClick={() => setActiveStep((s) => Math.max(1, s - 1))}
                className="px-5 py-2.5 rounded-full border border-[#E8C9CC] disabled:opacity-40 hover:border-[#B90826] text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] transition-colors"
              >
                Previous Step
              </button>
              {activeStep < 8 ? (
                <button
                  type="button"
                  onClick={() => setActiveStep((s) => Math.min(8, s + 1))}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#B90826] hover:bg-[#76152D] text-white text-xs font-semibold tracking-[0.1em] uppercase transition-colors"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleTransfer}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#B90826] hover:bg-[#76152D] text-white text-xs font-semibold tracking-[0.1em] uppercase transition-colors"
                >
                  <span>Transfer to Custom Enquiry</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Right 5 Cols: Visual Preview & Persistent Selection Summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="rounded-2xl border border-[#E8C9CC] bg-white p-5 sm:p-7">
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#E8C9CC]">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B90826]">
                    Studio Visual &amp; Specification Preview
                  </p>
                  <p className="font-serif text-xl text-[#76152D] mt-0.5">
                    {config.shape} · {numericTierCount}{' '}
                    {numericTierCount === 1 ? 'Tier' : 'Tiers'}
                  </p>
                </div>
                <div className="flex -space-x-1" aria-hidden="true">
                  {selectedPaletteObj.swatches.map((hex) => (
                    <span
                      key={hex}
                      className="w-5 h-5 rounded-full border border-[#E8C9CC]"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Contextual Photographic Preview matching Shape */}
              <div className="mt-4 aspect-[4/3] overflow-hidden rounded-xl border border-[#E8C9CC]">
                <StudioAssetPlate
                  asset={selectedShapeObj.asset}
                  showShootTag
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Honest 2D Architectural Tier Schematic reflecting live Tiers + Palette */}
              <div className="mt-4 rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] p-4 flex items-center gap-4">
                <svg
                  viewBox="0 0 180 120"
                  fill="none"
                  className="w-28 h-20 shrink-0"
                  aria-label={`2D architectural tier schematic for ${numericTierCount} tier cake`}
                >
                  <ellipse
                    cx="90"
                    cy="106"
                    rx="66"
                    ry="7"
                    stroke="#76152D"
                    strokeWidth="1.4"
                  />
                  <rect
                    x="38"
                    y="78"
                    width="104"
                    height="26"
                    rx={config.shape.includes('Square') ? '1' : '4'}
                    fill={selectedPaletteObj.swatches[0]}
                    stroke="#76152D"
                    strokeWidth="1.4"
                  />
                  {numericTierCount >= 2 && (
                    <rect
                      x="52"
                      y="54"
                      width="76"
                      height="24"
                      rx={config.shape.includes('Square') ? '1' : '4'}
                      fill={selectedPaletteObj.swatches[1]}
                      stroke="#76152D"
                      strokeWidth="1.4"
                    />
                  )}
                  {numericTierCount >= 3 && (
                    <rect
                      x="64"
                      y="32"
                      width="52"
                      height="22"
                      rx={config.shape.includes('Square') ? '1' : '3'}
                      fill={selectedPaletteObj.swatches[0]}
                      stroke="#76152D"
                      strokeWidth="1.4"
                    />
                  )}
                  {numericTierCount >= 4 && (
                    <rect
                      x="74"
                      y="14"
                      width="32"
                      height="18"
                      rx={config.shape.includes('Square') ? '1' : '3'}
                      fill={selectedPaletteObj.swatches[2]}
                      stroke="#76152D"
                      strokeWidth="1.4"
                    />
                  )}
                </svg>
                <div className="text-xs leading-relaxed text-[#573A38]">
                  <p className="font-semibold text-[#76152D]">2D Elevation Blueprint</p>
                  <p className="mt-0.5">
                    Reflects your selected tier count and palette swatches alongside real
                    studio reference photography.
                  </p>
                </div>
              </div>

              {/* Persistent Live Summary of all 8 Steps */}
              <dl className="mt-5 pt-5 border-t border-[#E8C9CC] space-y-2.5 text-xs">
                <div className="flex justify-between gap-3">
                  <dt className="text-[#573A38]/75">1. Occasion</dt>
                  <dd className="font-medium text-[#76152D] text-right">{config.occasion}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#573A38]/75">2. Cake Shape</dt>
                  <dd className="font-medium text-[#76152D] text-right">{config.shape}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#573A38]/75">3. Tiers</dt>
                  <dd className="font-medium text-[#76152D] text-right">{config.tierCount}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#573A38]/75">4. Colour Palette</dt>
                  <dd className="font-medium text-[#76152D] text-right">
                    {config.colourPalette}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#573A38]/75">5. Frosting Style</dt>
                  <dd className="font-medium text-[#76152D] text-right">
                    {config.frostingStyle}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#573A38]/75">6. Decoration</dt>
                  <dd className="font-medium text-[#76152D] text-right">
                    {config.decorationStyle}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#573A38]/75">7. Flavour &amp; Filling</dt>
                  <dd className="font-medium text-[#76152D] text-right">
                    {config.cakeFlavour}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#573A38]/75">8. Approximate Servings</dt>
                  <dd className="font-medium text-[#76152D] text-right tabular-nums">
                    {config.servings} guests
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleTransfer}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-[#B90826] hover:bg-[#76152D] text-white text-xs font-semibold tracking-[0.12em] uppercase shadow-[0_12px_28px_-10px_rgba(185,8,38,0.48)] transition-colors"
              >
                <span>Transfer Design to Custom Cake Enquiry</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Six Studio Shape, Tier & Palette Study Plates */}
      <section className="bg-white py-14 sm:py-20 px-5 sm:px-8 lg:px-12">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-2xl mb-10">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-2">
              Studio Shape &amp; Texture Reference Library
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3.2vw,2.75rem)] leading-tight text-[#76152D]">
              Silhouettes, tier proportions &amp; colour studies
            </h2>
          </div>

          <IcingRibbonDivider className="w-full h-7 mb-10" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {DESIGN_STUDIO_PREVIEW_GALLERY.map((asset) => (
              <div
                key={asset.slotId}
                className="rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] overflow-hidden"
              >
                <div className="aspect-[4/3] border-b border-[#E8C9CC]">
                  <StudioAssetPlate asset={asset} showShootTag />
                </div>
                <div className="p-5">
                  <p className="font-serif text-lg text-[#76152D]">{asset.title}</p>
                  <p className="mt-1 text-xs text-[#573A38]">{asset.stylingNote}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
