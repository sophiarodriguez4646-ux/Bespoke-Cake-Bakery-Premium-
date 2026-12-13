import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  FLAVOUR_PAIRINGS,
  JOURNAL_ARTICLES,
  STUDIO_ASSETS,
  STUDIO_PROMISES,
} from '../data/bakeryData';
import { HOME_EDUCATIONAL_HIGHLIGHTS } from '../data/expansionData';
import { PageRoute } from '../utils/bakeryLogic';
import { EditorialImage } from '../components/EditorialImage';
import { StudioAssetPlate } from '../components/StudioAssetPlate';
import {
  ButtercreamSwirlDraw,
  FrostingSectionReveal,
  GentleCreamFloat,
  IcingRibbonDivider,
} from '../components/FrostingMotion';
import { TestimonialSlider } from '../components/TestimonialSlider';
import { FinalCtaSection } from '../components/FinalCtaSection';

interface HomePageProps {
  onNavigate: (route: PageRoute, hashTarget?: string) => void;
  onStartCustomEnquiry: (prefill: {
    occasion?: string;
    cakeFlavour?: string;
    cakeStyle?: string;
    servings?: number;
    designRequirements?: string;
  }) => void;
  onOpenJournalArticle: (articleId: string) => void;
}

const OCCASION_CARDS = [
  {
    id: 'Wedding',
    label: 'Wedding',
    summary: 'Architectural multi-tier cakes & private tasting consultations.',
    targetRoute: '/wedding-cakes' as PageRoute,
  },
  {
    id: 'Birthday',
    label: 'Birthday',
    summary: 'Lambeth piping, tall tapers, and bespoke flavour pairings.',
    targetRoute: '/celebration-cakes' as PageRoute,
  },
  {
    id: 'Anniversary',
    label: 'Anniversary',
    summary: 'Sweetheart silhouettes, figs, berries, and satin ribbons.',
    targetRoute: '/celebration-cakes' as PageRoute,
  },
  {
    id: 'Baby Shower',
    label: 'Baby Shower',
    summary: 'Petal-soft chamomile & garden rose pastel centrepieces.',
    targetRoute: '/celebration-cakes' as PageRoute,
  },
  {
    id: 'Graduation',
    label: 'Graduation',
    summary: 'Classic couverture tiers with monogram medallions.',
    targetRoute: '/celebration-cakes' as PageRoute,
  },
  {
    id: 'Custom',
    label: 'Bespoke Soirée',
    summary: 'Design from scratch with your moodboard and guest count.',
    targetRoute: '/bespoke-creations' as PageRoute,
  },
];

export function HomePage({
  onNavigate,
  onStartCustomEnquiry,
  onOpenJournalArticle,
}: HomePageProps) {
  const [selectedFlavourId, setSelectedFlavourId] = useState(FLAVOUR_PAIRINGS[0].id);
  const [selectedOccasionId, setSelectedOccasionId] = useState(OCCASION_CARDS[0].id);

  const currentFlavour =
    FLAVOUR_PAIRINGS.find((f) => f.id === selectedFlavourId) ?? FLAVOUR_PAIRINGS[0];
  const currentOccasion =
    OCCASION_CARDS.find((o) => o.id === selectedOccasionId) ?? OCCASION_CARDS[0];

  return (
    <div>
      {/* 1. LUXURY ELLIPTICAL HERO (Image 1 of 5) */}
      <section className="relative bg-[#B90826] px-4 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-16 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 14% 18%, rgba(243,212,213,0.28) 0%, transparent 42%), radial-gradient(circle at 88% 84%, rgba(118,21,45,0.55) 0%, transparent 45%)',
          }}
        />

        <div className="relative max-w-[1320px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative bg-white rounded-[36px] md:rounded-[140px] lg:rounded-[200px] px-6 sm:px-12 md:px-16 lg:px-20 py-10 sm:py-14 lg:py-16 shadow-[0_24px_60px_-20px_rgba(72,4,17,0.38)] border border-[#F3D4D5]/60"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none hidden md:block absolute inset-4 rounded-[128px] lg:rounded-[186px] border border-[#E8C9CC]/75"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
                <p className="text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase text-[#76152D]/85 mb-4 sm:mb-5">
                  Luxury Custom Cake Studio
                </p>

                <h1 className="text-[#76152D] font-serif leading-[1.03] tracking-tight text-[clamp(2.35rem,5vw,4.35rem)]">
                  <span className="block">
                    <span className="font-script text-[#B90826] text-[clamp(3.2rem,6.5vw,5.4rem)] font-normal pr-3.5 leading-[0.85]">
                      Made
                    </span>{' '}
                    <span className="italic font-normal">for</span>
                  </span>
                  <span className="block mt-1">
                    your{' '}
                    <span className="font-script text-[#B90826] text-[clamp(3.3rem,6.6vw,5.5rem)] font-normal px-1.5 leading-[0.82]">
                      sweetest
                    </span>
                  </span>
                  <span className="block mt-1 font-semibold">celebrations.</span>
                </h1>

                <p className="mt-5 sm:mt-6 max-w-[46ch] text-[15px] sm:text-base leading-[1.7] text-[#573A38]">
                  Thoughtfully designed, handcrafted cakes that turn your most meaningful
                  moments into unforgettable celebrations—from heirloom weddings to intimate
                  candlelit tables.
                </p>

                <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-center gap-4 sm:gap-7 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact', 'custom-cake')}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase text-white bg-[#B90826] hover:bg-[#76152D] active:scale-[0.98] rounded-full shadow-[0_10px_24px_-8px_rgba(185,8,38,0.55)] transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] focus-visible:ring-offset-2"
                  >
                    <span>CREATE YOUR DREAM CAKE</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('/collections')}
                    className="group inline-flex items-center gap-2 py-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#76152D] hover:text-[#B90826] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] rounded-sm"
                  >
                    <span className="border-b border-[#D98D9B] group-hover:border-[#B90826] pb-0.5 transition-colors">
                      EXPLORE CAKE COLLECTIONS
                    </span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full max-w-[330px] sm:max-w-[365px] lg:max-w-[380px]"
                >
                  <div
                    aria-hidden="true"
                    className="absolute -inset-2.5 sm:-inset-3 rounded-t-[200px] rounded-b-[28px] bg-[#F3D4D5]/55 border border-[#E8C9CC]"
                  />
                  <GentleCreamFloat
                    amplitude={5}
                    duration={5}
                    className="hidden sm:block absolute -left-4 top-16 z-20 w-3 h-3 rounded-full bg-[#FFF9F6] border border-[#D98D9B] shadow-sm pointer-events-none"
                  >
                    <span className="sr-only" />
                  </GentleCreamFloat>
                  <GentleCreamFloat
                    amplitude={6}
                    duration={6.2}
                    className="hidden sm:block absolute -right-3 bottom-16 z-20 w-2.5 h-2.5 rounded-full bg-[#F3D4D5] border border-[#B90826]/40 pointer-events-none"
                  >
                    <span className="sr-only" />
                  </GentleCreamFloat>

                  <div className="relative overflow-hidden rounded-t-[190px] rounded-b-[22px] border border-[#E8C9CC] bg-[#FFF9F6] aspect-[3/4]">
                    <StudioAssetPlate
                      asset={STUDIO_ASSETS.homeHero}
                      loading="eager"
                      className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                </motion.div>

                <div className="mt-5 flex items-center justify-center gap-2 text-[11px] tracking-[0.14em] uppercase text-[#76152D]/80">
                  <span>Bespoke Tiered Patisserie</span>
                  <span aria-hidden="true">·</span>
                  <span>Hand-Piped Detail</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. EDITORIAL INTRODUCTION + BUTTERCREAM SWIRL ANIMATION */}
      <section className="bg-white py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <FrostingSectionReveal className="lg:col-span-6">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-3">
              Inside the Atelier
            </p>
            <h2 className="font-serif text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.06] text-[#76152D]">
              More than cakes.
              <span className="block mt-1 font-script text-[clamp(2.8rem,4.8vw,4.2rem)] text-[#B90826] font-normal leading-[0.9]">
                A little piece of art.
              </span>
            </h2>
            <ButtercreamSwirlDraw className="w-40 h-11 mt-4" strokeColor="#B90826" />
          </FrostingSectionReveal>

          <FrostingSectionReveal delay={0.08} className="lg:col-span-6">
            <p className="text-base sm:text-[17px] leading-[1.78] text-[#573A38]">
              Every celebration deserves something extraordinary. In our studio, cultured
              buttercream, slow-simmered fruit compotes, and hand-piped Lambeth reliefs
              come together in quiet harmony—tailored to your linen palette, seasonal
              flowers, and guest list.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('/our-story')}
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#B90826] hover:text-[#76152D] border-b border-[#B90826]/40 hover:border-[#76152D] pb-1 transition-colors"
              >
                <span>Read Our Story &amp; Philosophy</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <span className="font-serif italic text-base text-[#76152D]/85">
                Made with love. Crafted with intention.
              </span>
            </div>
          </FrostingSectionReveal>
        </div>
      </section>

      {/* 3. FEATURED CAKE COLLECTIONS COLLAGE (Images 2, 3, 4 of 5) */}
      <section className="bg-[#FFF9F6] py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-3">
                Featured Cake Collections
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] text-[#76152D]">
                Crafted silhouettes{' '}
                <span className="font-script text-[clamp(2.5rem,4.4vw,3.8rem)] text-[#B90826] font-normal pl-1">
                  for every table
                </span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/collections')}
              className="self-start md:self-auto inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#76152D]/30 hover:border-[#B90826] hover:bg-[#B90826] hover:text-white text-[#76152D] text-xs font-semibold tracking-[0.12em] uppercase transition-colors whitespace-nowrap"
            >
              <span>Browse All Collections</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Showcase 1: Signature Tier */}
            <FrostingSectionReveal className="lg:col-span-4 group">
              <button
                type="button"
                onClick={() => onNavigate('/collections')}
                className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] rounded-md"
              >
                <div className="overflow-hidden rounded-md border border-[#E8C9CC] bg-white aspect-[3/4]">
                  <StudioAssetPlate
                    asset={STUDIO_ASSETS.homeSignature}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-xl text-[#76152D] group-hover:text-[#B90826] transition-colors">
                      Signature Tiered Cakes
                    </h3>
                    <p className="mt-1 text-sm text-[#573A38]">
                      Scalloped Lambeth piping &amp; silk satin bows
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 mt-1.5 text-[#B90826] shrink-0" aria-hidden="true" />
                </div>
              </button>
            </FrostingSectionReveal>

            {/* Showcase 2: Floral Creations */}
            <FrostingSectionReveal delay={0.08} className="lg:col-span-3 lg:mt-12 group">
              <button
                type="button"
                onClick={() => onNavigate('/collections')}
                className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] rounded-md"
              >
                <div className="overflow-hidden rounded-md border border-[#E8C9CC] bg-white aspect-[3/4]">
                  <StudioAssetPlate
                    asset={STUDIO_ASSETS.homeFloral}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-xl text-[#76152D] group-hover:text-[#B90826] transition-colors">
                      Botanical &amp; Floral
                    </h3>
                    <p className="mt-1 text-sm text-[#573A38]">
                      Garden roses &amp; textured ivory buttercream
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 mt-1.5 text-[#B90826] shrink-0" aria-hidden="true" />
                </div>
              </button>
            </FrostingSectionReveal>

            {/* Showcase 3: Sweetheart Cherry */}
            <FrostingSectionReveal delay={0.14} className="lg:col-span-5 lg:mt-4 group">
              <button
                type="button"
                onClick={() => onNavigate('/collections')}
                className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] rounded-md"
              >
                <div className="grid grid-cols-12 overflow-hidden rounded-md border border-[#B90826] bg-[#B90826]">
                  <div className="col-span-10 overflow-hidden aspect-[4/3] bg-white">
                    <StudioAssetPlate
                      asset={STUDIO_ASSETS.homeSweetheart}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="col-span-2 flex items-center justify-center p-2 text-[#FFF9F6]">
                    <span
                      className="text-[10px] tracking-[0.22em] uppercase [writing-mode:vertical-rl] rotate-180 opacity-90"
                      aria-hidden="true"
                    >
                      Sweetheart
                    </span>
                  </div>
                </div>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-xl text-[#76152D] group-hover:text-[#B90826] transition-colors">
                      The Sweetheart Collection
                    </h3>
                    <p className="mt-1 text-sm text-[#573A38]">
                      Heart-shaped vintage sponges with Chantilly cream &amp; Morello cherries
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 mt-1.5 text-[#B90826] shrink-0" aria-hidden="true" />
                </div>
              </button>
            </FrostingSectionReveal>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE OCCASION SELECTOR */}
      <section className="bg-white py-16 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
            <div>
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-2">
                Occasion Guide
              </p>
              <h2 className="font-serif text-[clamp(1.85rem,3.2vw,2.75rem)] leading-tight text-[#76152D]">
                What are you celebrating?
              </h2>
            </div>
            <p className="text-sm text-[#573A38] max-w-[42ch]">
              Select your celebration below to jump directly to tailored silhouettes or begin
              a pre-filled custom cake brief.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2.5 pb-6 border-b border-[#E8C9CC]"
            role="tablist"
            aria-label="Select celebration occasion"
          >
            {OCCASION_CARDS.map((card) => {
              const active = card.id === selectedOccasionId;
              return (
                <button
                  key={card.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedOccasionId(card.id)}
                  className={`px-4 py-2.5 rounded-full text-xs font-semibold tracking-[0.08em] uppercase border transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] ${
                    active
                      ? 'bg-[#B90826] border-[#B90826] text-white'
                      : 'bg-[#FFF9F6] border-[#E8C9CC] text-[#76152D] hover:border-[#B90826]'
                  }`}
                >
                  {card.label}
                </button>
              );
            })}
          </div>

          <div className="mt-7 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#FFF9F6] rounded-xl border border-[#E8C9CC] p-6 sm:p-8">
            <div>
              <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#B90826]">
                Selected Celebration · {currentOccasion.label}
              </p>
              <h3 className="mt-1.5 font-serif text-2xl text-[#76152D]">
                {currentOccasion.summary}
              </h3>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate(currentOccasion.targetRoute)}
                className="px-5 py-3 rounded-full border border-[#76152D]/30 hover:border-[#B90826] text-[#76152D] hover:text-[#B90826] text-xs font-semibold tracking-[0.1em] uppercase transition-colors whitespace-nowrap"
              >
                Explore {currentOccasion.label} Showcase
              </button>
              <button
                type="button"
                onClick={() =>
                  onStartCustomEnquiry({
                    occasion: currentOccasion.id === 'Custom' ? 'Other' : currentOccasion.id,
                    designRequirements: `Custom ${currentOccasion.label} cake enquiry.`,
                  })
                }
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B90826] hover:bg-[#76152D] text-white text-xs font-semibold tracking-[0.1em] uppercase transition-colors whitespace-nowrap"
              >
                <span>Enquire for {currentOccasion.label}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BESPOKE TASTING STUDIO & VISUAL SHOWCASE (Image 5 of 5) */}
      <section className="bg-[#B90826] py-16 sm:py-24 px-5 sm:px-8 lg:px-12">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <FrostingSectionReveal className="lg:col-span-5 bg-white rounded-xl p-3 sm:p-4 flex">
            <div className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-3">
                  Bespoke Design Process
                </p>
                <h2 className="font-serif text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.1] text-[#76152D]">
                  Your celebration.
                  <span className="block">Your cake.</span>
                  <span className="block font-script text-[clamp(2.5rem,4.2vw,3.4rem)] text-[#B90826] font-normal leading-[0.92] mt-1">
                    Your imagination.
                  </span>
                </h2>
                <p className="mt-4 text-[15px] leading-[1.7] text-[#573A38]">
                  Choose your sponge, seasonal fruit compote, Swiss meringue finish, and
                  tier proportions—crafted fresh to order.
                </p>

                <div className="mt-6 pt-5 border-t border-[#E8C9CC]">
                  <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#76152D]/80 mb-2.5">
                    Preview a Flavour Pairing
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {FLAVOUR_PAIRINGS.slice(0, 4).map((flavour) => {
                      const active = flavour.id === selectedFlavourId;
                      return (
                        <button
                          key={flavour.id}
                          type="button"
                          onClick={() => setSelectedFlavourId(flavour.id)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                            active
                              ? 'bg-[#76152D] border-[#76152D] text-white'
                              : 'bg-white border-[#E8C9CC] text-[#573A38] hover:border-[#B90826]'
                          }`}
                        >
                          {flavour.name.split('&')[0].trim()}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 p-4 rounded-lg bg-white border border-[#E8C9CC]">
                    <p className="font-serif text-sm font-semibold text-[#76152D]">
                      {currentFlavour.name}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#573A38]">
                      {currentFlavour.sponge} · {currentFlavour.filling}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onStartCustomEnquiry({
                      cakeFlavour: currentFlavour.name,
                    })
                  }
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#B90826] hover:bg-[#76152D] text-white text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
                >
                  <span>START CUSTOM ORDER</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/bespoke-creations')}
                  className="px-5 py-3.5 rounded-full border border-[#E8C9CC] hover:border-[#B90826] text-[#76152D] text-xs font-semibold tracking-[0.1em] uppercase transition-colors whitespace-nowrap"
                >
                  Design Guide
                </button>
              </div>
            </div>
          </FrostingSectionReveal>

          <FrostingSectionReveal delay={0.08} className="lg:col-span-7 bg-white p-2.5 sm:p-3 rounded-xl flex">
            <div className="relative w-full overflow-hidden rounded-lg border border-[#E8C9CC] min-h-[300px] sm:min-h-[420px] lg:min-h-full">
              <StudioAssetPlate
                asset={STUDIO_ASSETS.homeDessertTable}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </FrostingSectionReveal>
        </div>
      </section>

      {/* 6. WEDDING & CELEBRATION FEATURE SPLIT + STUDIO PROMISE */}
      <section className="bg-[#FFF9F6] py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {/* Wedding Cake Feature */}
            <div className="rounded-xl bg-[#76152D] text-[#FFF9F6] overflow-hidden flex flex-col justify-between">
              <div>
                <div className="aspect-[16/9] overflow-hidden border-b border-[#D98D9B]/25">
                  <EditorialImage
                    src="/src/assets/images/wed_pressed_botanical_1797090748951.jpg"
                    alt="Three-tier ivory buttercream wedding cake pressed with seasonal edible florals in a sunlit garden conservatory"
                    fallbackTitle="Wedding Cakes & Private Tastings"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 sm:p-10 pb-0">
                  <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#F3D4D5] mb-3">
                    Bridal Patisserie
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl leading-tight">
                    Wedding Cakes &amp; Private Tastings
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.7] text-[#F3D4D5]/90 max-w-[46ch]">
                    Multi-tier Lambeth heirlooms, pressed botanical finishes, and sculpted
                    wafer-paper silhouettes—paired with guided tasting flights for your reception.
                  </p>
                </div>
              </div>
              <div className="mx-8 sm:mx-10 mb-8 sm:mb-10 mt-8 pt-6 border-t border-[#D98D9B]/30 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/wedding-cakes')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFF9F6] text-[#76152D] hover:bg-[#F3D4D5] text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
                >
                  <span>Explore Wedding Cakes</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Celebration Cake Feature */}
            <div className="rounded-xl bg-white border border-[#E8C9CC] overflow-hidden flex flex-col justify-between">
              <div>
                <div className="aspect-[16/9] overflow-hidden border-b border-[#E8C9CC]">
                  <EditorialImage
                    src="/src/assets/images/cel_birthday_tapers_1797090750646.jpg"
                    alt="Tall blush buttercream birthday cake with scalloped ivory swags, dark cherries, and glowing dusty-rose taper candles"
                    fallbackTitle="Celebration Cakes for Every Chapter"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 sm:p-10 pb-0">
                  <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-3">
                    Milestone Gatherings
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl leading-tight text-[#76152D]">
                    Celebration Cakes for Every Chapter
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.7] text-[#573A38] max-w-[46ch]">
                    Thoughtfully scaled single and two-tier designs for milestone birthdays,
                    anniversaries, graduations, baby showers, and intimate dinner soirées.
                  </p>
                </div>
              </div>
              <div className="mx-8 sm:mx-10 mb-8 sm:mb-10 mt-8 pt-6 border-t border-[#E8C9CC] flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/celebration-cakes')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B90826] hover:bg-[#76152D] text-white text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
                >
                  <span>View Celebration Cakes</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <IcingRibbonDivider className="w-full h-7 mb-10" />

          {/* Four Studio Promises */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {STUDIO_PROMISES.map((item) => (
              <div key={item.number} className="lg:border-r lg:last:border-r-0 lg:border-[#E8C9CC] lg:pr-6">
                <span className="font-serif text-lg font-medium text-[#B90826] tabular-nums">
                  {item.number}
                </span>
                <h3 className="mt-3 text-sm font-semibold tracking-[0.12em] uppercase text-[#76152D]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#573A38]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIAL SLIDER */}
      <TestimonialSlider />

      {/* 8. JOURNAL PREVIEW */}
      <section className="bg-white py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-2">
                From the Atelier Journal
              </p>
              <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.9rem)] leading-tight text-[#76152D]">
                Stories on flavour, craft &amp; design
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/journal')}
              className="self-start md:self-auto inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#B90826] hover:text-[#76152D] border-b border-[#B90826]/40 pb-1 transition-colors"
            >
              <span>Read All Six Journal Essays</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {JOURNAL_ARTICLES.slice(0, 3).map((article, idx) => {
              const previewPhotos = [
                {
                  src: '/src/assets/images/journal_tasting_flight_1797088358876.jpg',
                  alt: 'Overhead flatlay of a luxury wedding cake tasting flight on ceramic plates with compote jars and roses',
                },
                {
                  src: '/src/assets/images/col_pistachio_tier_1797090749695.jpg',
                  alt: 'Two-tier sage buttercream cake topped with candied blood orange slices and roasted Bronte pistachios',
                },
                {
                  src: '/src/assets/images/our_story_atelier_piping_1797088356214.jpg',
                  alt: 'Pastry chef hands piping blush Swiss meringue shell borders onto a two-tier cake on a stoneware turntable',
                },
              ];
              const cover = previewPhotos[idx] ?? previewPhotos[0];

              return (
                <article
                  key={article.id}
                  className="group rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] overflow-hidden flex flex-col justify-between hover:border-[#B90826] transition-colors"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden border-b border-[#E8C9CC]">
                      <EditorialImage
                        src={cover.src}
                        alt={cover.alt}
                        fallbackTitle={article.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-6 sm:p-7 pb-0">
                      <div className="flex items-center gap-2 text-xs text-[#573A38]/80">
                        <span className="text-[#B90826] font-medium">{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="mt-3 font-serif text-xl leading-snug text-[#76152D]">
                        {article.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#573A38]">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="mx-6 sm:mx-7 mb-6 sm:mb-7 mt-6 pt-4 border-t border-[#E8C9CC]">
                    <button
                      type="button"
                      onClick={() => onOpenJournalArticle(article.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#B90826] hover:text-[#76152D] transition-colors"
                    >
                      <span>Read Article</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8B. STUDIO PLANNING GUIDES & EXPANDED RESOURCES (6 Educational Cards) */}
      <section className="bg-[#FFF9F6] py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-2">
                Commissioning &amp; Flavour Guides
              </p>
              <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.9rem)] leading-tight text-[#76152D]">
                Every studio resource{' '}
                <span className="font-script text-[clamp(2.4rem,4.2vw,3.6rem)] text-[#B90826] font-normal pl-1">
                  at your fingertips
                </span>
              </h2>
            </div>
            <p className="text-sm text-[#573A38] max-w-[44ch]">
              Explore our interactive cake studio, artisan flavour cellar, seven-stage
              process timeline, care guide, curated packages, and 28 FAQs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {HOME_EDUCATIONAL_HIGHLIGHTS.map((card) => (
              <article
                key={card.number}
                className="group rounded-xl border border-[#E8C9CC] bg-white overflow-hidden flex flex-col justify-between hover:border-[#B90826] transition-colors"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden border-b border-[#E8C9CC]">
                    <EditorialImage
                      src={card.imageSrc}
                      alt={card.imageAlt}
                      fallbackTitle={card.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 sm:p-7 pb-0">
                    <span className="font-serif text-xl text-[#B90826] tabular-nums">
                      {card.number}
                    </span>
                    <h3 className="mt-2 font-serif text-xl text-[#76152D]">{card.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#573A38]">
                      {card.summary}
                    </p>
                  </div>
                </div>
                <div className="mx-6 sm:mx-7 mb-6 sm:mb-7 mt-6 pt-4 border-t border-[#E8C9CC]">
                  <button
                    type="button"
                    onClick={() => onNavigate(card.route)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#B90826] hover:text-[#76152D] transition-colors"
                  >
                    <span>{card.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FINAL ENQUIRY CTA */}
      <FinalCtaSection onEnquire={() => onNavigate('/contact', 'custom-cake')} />
    </div>
  );
}
