import { ArrowRight } from 'lucide-react';
import { CELEBRATION_CATEGORIES } from '../data/bakeryData';
import { OCCASION_INSPIRATION_CARDS_6 } from '../data/expansionData';
import { StudioAssetPlate } from '../components/StudioAssetPlate';
import { FrostingSectionReveal, IcingRibbonDivider } from '../components/FrostingMotion';

interface CelebrationCakesPageProps {
  onEnquireOccasion: (occasion: string, designNote: string) => void;
}

export function CelebrationCakesPage({ onEnquireOccasion }: CelebrationCakesPageProps) {
  const mainCategories = CELEBRATION_CATEGORIES.slice(0, 4);
  const specialCategory = CELEBRATION_CATEGORIES[4];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(`celebration-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#FFF9F6]">
      {/* Page Hero Header */}
      <section className="bg-white py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-3">
                Celebration Cakes
              </p>
              <h1 className="font-serif text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.06] text-[#76152D]">
                Sweet centrepieces for{' '}
                <span className="font-script text-[clamp(2.8rem,4.8vw,4.2rem)] text-[#B90826] font-normal pl-1">
                  every milestone.
                </span>
              </h1>
            </div>
            <p className="lg:col-span-5 text-[15px] leading-[1.7] text-[#573A38]">
              Whether you are hosting an intimate dinner party or a joyous family
              gathering, each celebration cake is baked fresh to order with seasonal
              compotes and custom colour palettes.
            </p>
          </div>

          {/* Quick Jump Tabs */}
          <div className="mt-9 pt-7 border-t border-[#E8C9CC] flex flex-wrap gap-2">
            {CELEBRATION_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => scrollToSection(cat.id)}
                className="px-4 py-2 rounded-full border border-[#E8C9CC] bg-[#FFF9F6] hover:border-[#B90826] hover:text-[#B90826] text-xs font-semibold tracking-[0.06em] uppercase text-[#76152D] transition-colors whitespace-nowrap"
              >
                {cat.occasion === 'Other' ? 'Special Celebrations' : cat.occasion}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Four Alternating Celebration Showcases (4 Unique Images) */}
      <section className="py-14 sm:py-20 px-5 sm:px-8 lg:px-12">
        <div className="max-w-[1320px] mx-auto space-y-16">
          {mainCategories.map((cat, index) => {
            const isReversed = index % 2 === 1;
            const enquiryOccasion =
              cat.occasion === 'Birthdays'
                ? 'Birthday'
                : cat.occasion === 'Anniversaries'
                  ? 'Anniversary'
                  : cat.occasion === 'Graduations'
                    ? 'Graduation'
                    : 'Baby Shower';

            return (
              <div key={cat.id}>
                <FrostingSectionReveal>
                  <article
                    id={`celebration-${cat.id}`}
                    className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white rounded-2xl border border-[#E8C9CC] p-5 sm:p-8 lg:p-10"
                  >
                    <div
                      className={`lg:col-span-6 ${
                        isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[#E8C9CC]">
                        <StudioAssetPlate
                          asset={cat.asset}
                          showShootTag
                          loading={index === 0 ? 'eager' : 'lazy'}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-6 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#B90826]">
                        0{index + 1} · {cat.occasion}
                      </p>
                      <h2 className="mt-2 font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-tight text-[#76152D]">
                        {cat.headline}
                      </h2>
                      <p className="mt-4 text-[15px] leading-[1.75] text-[#573A38]">
                        {cat.description}
                      </p>

                      <dl className="mt-6 pt-5 border-t border-[#E8C9CC] space-y-3 text-sm">
                        <div>
                          <dt className="text-[11px] uppercase tracking-[0.12em] text-[#76152D]/75">
                            Favourite Flavour Pairings
                          </dt>
                          <dd className="mt-0.5 font-medium text-[#76152D]">
                            {cat.popularFlavours}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[11px] uppercase tracking-[0.12em] text-[#76152D]/75">
                            Recommended Proportions
                          </dt>
                          <dd className="mt-0.5 text-[#573A38]">{cat.sizingTip}</dd>
                        </div>
                      </dl>

                      <div className="mt-7">
                        <button
                          type="button"
                          onClick={() =>
                            onEnquireOccasion(
                              enquiryOccasion,
                              `Celebration cake enquiry for ${cat.occasion}: ${cat.headline}.`,
                            )
                          }
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B90826] hover:bg-[#76152D] text-white text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
                        >
                          <span>Enquire for {cat.occasion}</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                </FrostingSectionReveal>
                {index < mainCategories.length - 1 && (
                  <IcingRibbonDivider className="w-full h-7 mt-12" />
                )}
              </div>
            );
          })}

          {/* 5th Celebration Category: Special Celebrations (Editorial Banner without image reuse) */}
          <article
            id={`celebration-${specialCategory.id}`}
            className="scroll-mt-24 rounded-2xl bg-[#76152D] text-[#FFF9F6] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-8">
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#F3D4D5]">
                05 · Special Celebrations
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.85rem,3.2vw,2.75rem)] leading-tight">
                {specialCategory.headline}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.75] text-[#F3D4D5]/90 max-w-[56ch]">
                {specialCategory.description}
              </p>
              <p className="mt-4 text-xs text-[#F3D4D5]">
                {specialCategory.popularFlavours} · {specialCategory.sizingTip}
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() =>
                  onEnquireOccasion(
                    'Engagement',
                    'Special celebration bespoke cake enquiry.',
                  )
                }
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#B90826] hover:bg-[#FFF9F6] hover:text-[#76152D] text-white text-xs font-semibold tracking-[0.12em] uppercase transition-colors whitespace-nowrap"
              >
                <span>Plan Your Celebration Cake</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Six Editorial Occasion Styling Moodboards */}
          <div className="pt-8">
            <div className="max-w-2xl mb-10">
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-2">
                Seasonal Table Moodboards
              </p>
              <h2 className="font-serif text-[clamp(1.85rem,3.2vw,2.75rem)] leading-tight text-[#76152D]">
                Six bespoke celebration inspiration pairings
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {OCCASION_INSPIRATION_CARDS_6.map((card) => (
                <article
                  key={card.occasion}
                  className="rounded-xl border border-[#E8C9CC] bg-white p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#B90826]">
                      {card.palette}
                    </p>
                    <h3 className="mt-2 font-serif text-xl text-[#76152D]">
                      {card.occasion}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#573A38]">
                      {card.note}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onEnquireOccasion(
                        'Birthday',
                        `Inspired by "${card.occasion}" (${card.palette}).`,
                      )
                    }
                    className="mt-5 self-start inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#B90826] hover:text-[#76152D]"
                  >
                    <span>Enquire About This Mood</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
