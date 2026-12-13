import { ArrowRight } from 'lucide-react';
import { STUDIO_ASSETS, STUDIO_PROMISES, TEAM_MEMBERS } from '../data/bakeryData';
import {
  BEHIND_SCENES_EDITORIAL_4,
  INGREDIENT_FLAVOUR_CARDS_6,
} from '../data/expansionData';
import { PageRoute } from '../utils/bakeryLogic';
import { StudioAssetPlate } from '../components/StudioAssetPlate';
import {
  ButtercreamSwirlDraw,
  FrostingSectionReveal,
  IcingRibbonDivider,
} from '../components/FrostingMotion';

interface OurStoryPageProps {
  onNavigate: (route: PageRoute, hashTarget?: string) => void;
}

export function OurStoryPage({ onNavigate }: OurStoryPageProps) {
  return (
    <div className="bg-[#FFF9F6]">
      {/* Editorial Header & Studio Bench Photo (Image 1 of 3) */}
      <section className="bg-white py-14 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <FrostingSectionReveal className="lg:col-span-6">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-3">
              Our Story · Bespoke Bakery
            </p>
            <h1 className="font-serif text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.05] text-[#76152D]">
              Crafted with patience,{' '}
              <span className="font-script text-[clamp(2.9rem,5.2vw,4.6rem)] text-[#B90826] font-normal block mt-1 leading-[0.88]">
                shaped by hand.
              </span>
            </h1>
            <p className="mt-6 text-base sm:text-[17px] leading-[1.78] text-[#573A38] max-w-[50ch]">
              Bespoke Bakery began with a quiet conviction: a celebration cake should be
              remembered both for how it looked across a candlelit room and for the calm,
              unhurried joy of its very first forkful.
            </p>
            <p className="mt-4 text-[15px] leading-[1.75] text-[#573A38] max-w-[50ch]">
              Working in deliberate small batches, we sketch every silhouette to order,
              simmer whole orchard fruit into ruby-bright compotes, and pipe classic
              Lambeth reliefs by hand—never rushing a sponge or relying on factory mixes.
            </p>
            <ButtercreamSwirlDraw className="w-44 h-12 mt-6" />
          </FrostingSectionReveal>

          <FrostingSectionReveal delay={0.08} className="lg:col-span-6">
            <div className="rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] p-3">
              <div className="overflow-hidden rounded-lg aspect-[4/3]">
                <StudioAssetPlate
                  asset={STUDIO_ASSETS.storyAtelierPiping}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3 px-2 pb-1 text-xs text-[#573A38]/85 flex items-center justify-between gap-2">
                <span>Hand-piped Swiss meringue shell border inside the morning atelier</span>
                <span className="text-[#B90826] shrink-0">{STUDIO_ASSETS.storyAtelierPiping.slotId}</span>
              </p>
            </div>
          </FrostingSectionReveal>
        </div>
      </section>

      {/* Philosophy, Craftsmanship & Ingredients (Images 2 & 3 of 3) */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="rounded-xl border border-[#E8C9CC] overflow-hidden aspect-[4/3] bg-white">
                <StudioAssetPlate asset={STUDIO_ASSETS.storyIngredientsPlate} showShootTag />
              </div>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2">
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-3">
                Ingredients &amp; Provenance
              </p>
              <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.85rem)] leading-tight text-[#76152D]">
                Cultured butter, whole vanilla pods &amp; seasonal orchards.
              </h2>
              <p className="mt-4 text-[15px] sm:text-base leading-[1.78] text-[#573A38] max-w-[54ch]">
                Texture and flavour begin long before the piping bag. We bake with
                stone-milled pastry flour, pasture-raised eggs, single-origin 70% dark
                couverture, and European cultured butter whipped into light, barely sweet
                Swiss meringue buttercream.
              </p>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-[#E8C9CC]">
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#76152D]">
                    Slow-Simmered Compotes
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#573A38]">
                    Wild strawberries, Morello cherries, and black mission figs reduced in
                    copper pans within 48 hours of cake assembly.
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#76152D]">
                    Botanical Tinting
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#573A38]">
                    Soft blush, dusty rose, and champagne hues blended delicately for a
                    refined, painterly palette without harsh neon dyes.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <IcingRibbonDivider className="w-full h-7" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-3">
                Atelier Craftsmanship
              </p>
              <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.85rem)] leading-tight text-[#76152D]">
                Sketched to fit your room, linen, and guest count.
              </h2>
              <p className="mt-4 text-[15px] sm:text-base leading-[1.78] text-[#573A38] max-w-[54ch]">
                Before a single sponge enters the oven, each custom cake is mapped by
                proportion—balancing tier heights, ribbon widths, sugar florals, and
                pedestal elevation so the finished sculpture belongs naturally to your table.
              </p>

              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {STUDIO_PROMISES.map((p) => (
                  <div key={p.number} className="bg-white rounded-lg border border-[#E8C9CC] p-4">
                    <span className="font-serif text-base text-[#B90826] tabular-nums">
                      {p.number}
                    </span>
                    <p className="mt-1.5 text-xs font-semibold text-[#76152D]">{p.title}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#E8C9CC] overflow-hidden aspect-[4/3] bg-white">
                <StudioAssetPlate asset={STUDIO_ASSETS.storyBenchPlate} showShootTag />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Creative Team Section (Clearly Fictional Portfolio Profiles) */}
      <section className="bg-white py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-2">
                Creative Studio Team
              </p>
              <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.85rem)] leading-tight text-[#76152D]">
                The artisans behind the turntable
              </h2>
            </div>
            <p className="text-xs text-[#573A38]/80 max-w-[38ch]">
              Illustrative studio portfolio profiles—customise with your pastry team
              biographies prior to launch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {TEAM_MEMBERS.map((member, index) => (
              <article
                key={member.id}
                className="rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E8C9CC]">
                    <span className="font-serif text-2xl text-[#B90826] tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[11px] tracking-[0.14em] uppercase text-[#76152D]/75">
                      Atelier Team
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-2xl text-[#76152D]">{member.name}</h3>
                  <p className="mt-1 text-xs font-medium text-[#B90826]">{member.role}</p>
                  <p className="mt-4 text-sm leading-[1.7] text-[#573A38]">{member.bio}</p>
                </div>
                <p className="mt-6 pt-4 border-t border-[#E8C9CC] text-xs text-[#76152D]">
                  Focus: {member.specialty}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ingredient Provenance Ledger (6 Cards) */}
      <section className="bg-[#FFF9F6] py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-2xl mb-11">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-2">
              Six Pantry Cornerstones
            </p>
            <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.85rem)] leading-tight text-[#76152D]">
              Ingredients &amp; flavour philosophy inside every sponge
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INGREDIENT_FLAVOUR_CARDS_6.map((ing) => (
              <article
                key={ing.title}
                className="rounded-xl border border-[#E8C9CC] bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#B90826]">
                    {ing.origin}
                  </p>
                  <h3 className="mt-2 font-serif text-xl text-[#76152D]">{ing.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#573A38]">
                    {ing.note}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Behind-the-Scenes Studio Rhythm (4 Editorial Cards) */}
      <section className="bg-white py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-11">
            <div>
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-2">
                Behind the Scenes
              </p>
              <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.85rem)] leading-tight text-[#76152D]">
                Inside a typical studio bake day
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/our-process')}
              className="self-start md:self-auto inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#B90826] hover:text-[#76152D] border-b border-[#B90826]/40 pb-1"
            >
              <span>Follow Our 7-Stage Process</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BEHIND_SCENES_EDITORIAL_4.map((chapter) => (
              <article
                key={chapter.chapter}
                className="rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] p-6"
              >
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#B90826]">
                  {chapter.chapter}
                </p>
                <h3 className="mt-2.5 font-serif text-xl text-[#76152D]">{chapter.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#573A38]">
                  {chapter.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Enquiry CTA */}
      <section className="bg-[#76152D] text-[#FFF9F6] py-14 sm:py-20 px-5 sm:px-8 lg:px-12 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-[clamp(1.9rem,3.5vw,2.9rem)] leading-tight">
            Ready to design a cake around your own story?
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#F3D4D5] leading-relaxed">
            Share your celebration date, preferred flavours, and moodboard with our pastry
            studio.
          </p>
          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate('/contact', 'custom-cake')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#B90826] hover:bg-[#FFF9F6] hover:text-[#76152D] text-white text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
            >
              <span>Begin Custom Enquiry</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
