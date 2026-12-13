import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { STUDIO_ASSETS, WEDDING_SHOWCASES } from '../data/bakeryData';
import { DECORATION_TECHNIQUE_CARDS_6 } from '../data/expansionData';
import { StudioAssetPlate } from '../components/StudioAssetPlate';
import {
  ButtercreamSwirlDraw,
  FrostingSectionReveal,
  IcingRibbonDivider,
} from '../components/FrostingMotion';
import { WeddingConsultationForm } from '../components/forms/WeddingConsultationForm';

export function WeddingCakesPage() {
  const [selectedStyleForForm, setSelectedStyleForForm] = useState<string | undefined>(
    undefined,
  );

  const scrollToConsultation = (styleTitle?: string) => {
    if (styleTitle) {
      setSelectedStyleForForm(styleTitle);
    }
    const el = document.getElementById('wedding-consultation-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#FFF9F6]">
      {/* Bridal Hero Split (Image 1 of 4) */}
      <section className="bg-white py-14 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <FrostingSectionReveal className="lg:col-span-6">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-3">
              Wedding Cakes &amp; Bridal Tastings
            </p>
            <h1 className="font-serif text-[clamp(2.2rem,4.2vw,3.75rem)] leading-[1.05] text-[#76152D]">
              Heirloom wedding cakes{' '}
              <span className="font-script text-[clamp(2.8rem,5.2vw,4.5rem)] text-[#B90826] font-normal block mt-1 leading-[0.88]">
                designed for your day.
              </span>
            </h1>
            <p className="mt-6 text-base sm:text-[17px] leading-[1.78] text-[#573A38] max-w-[50ch]">
              From four-tier Lambeth silhouettes adorned with sugar peonies to botanical
              pressed-floral centrepieces, each wedding cake is sketched around your venue
              architecture, table linens, and floral palette.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToConsultation()}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#B90826] hover:bg-[#76152D] text-white text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
              >
                <span>Book a Wedding Consultation</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <ButtercreamSwirlDraw className="w-40 h-10 mt-6" />
          </FrostingSectionReveal>

          <FrostingSectionReveal delay={0.08} className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-[460px] rounded-t-[230px] rounded-b-2xl border border-[#E8C9CC] bg-[#FFF9F6] p-3">
              <div className="overflow-hidden rounded-t-[218px] rounded-b-xl aspect-[3/4]">
                <StudioAssetPlate
                  asset={STUDIO_ASSETS.wedIvoryLambeth}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </FrostingSectionReveal>
        </div>
      </section>

      {/* Multi-Tier Showcases & Finishes (Images 2, 3, 4 of 4) */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-2">
              Design Styles &amp; Finishes
            </p>
            <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.9rem)] leading-tight text-[#76152D]">
              Three to five tiers tailored to your reception
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {WEDDING_SHOWCASES.slice(1).map((showcase) => (
              <article
                key={showcase.id}
                className="rounded-xl border border-[#E8C9CC] bg-white overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] border-b border-[#E8C9CC]">
                    <StudioAssetPlate asset={showcase.asset} showShootTag />
                  </div>
                  <div className="p-6">
                    <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#B90826]">
                      {showcase.silhouette}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl text-[#76152D]">
                      {showcase.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#573A38]">
                      {showcase.description}
                    </p>

                    <div className="mt-4 pt-4 border-t border-[#E8C9CC] text-xs space-y-1.5 text-[#573A38]">
                      <p>
                        <strong className="text-[#76152D]">Finishes:</strong>{' '}
                        {showcase.finishes.join(' · ')}
                      </p>
                      <p>
                        <strong className="text-[#76152D]">Recommended Pairing:</strong>{' '}
                        {showcase.recommendedFlavours}
                      </p>
                      <p className="tabular-nums">
                        <strong className="text-[#76152D]">Scale:</strong> {showcase.tierGuide}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => scrollToConsultation()}
                    className="w-full py-2.5 px-4 rounded-full border border-[#E8C9CC] hover:border-[#B90826] hover:bg-[#B90826] hover:text-white text-[#76152D] text-xs font-semibold tracking-[0.1em] uppercase transition-colors"
                  >
                    Request This Bridal Style
                  </button>
                </div>
              </article>
            ))}
          </div>

          <IcingRibbonDivider className="w-full h-7 mt-14 mb-10" />

          {/* Customisation & Tasting Process Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white rounded-xl border border-[#E8C9CC] p-7 sm:p-9">
            <div>
              <span className="font-serif text-xl text-[#B90826]">01</span>
              <h3 className="mt-2 font-serif text-xl text-[#76152D]">
                Private Tasting Flights
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#573A38]">
                Sample six seasonal sponge, compote, and Swiss meringue pairings in our
                studio or via an arranged tasting box.
              </p>
            </div>
            <div>
              <span className="font-serif text-xl text-[#B90826]">02</span>
              <h3 className="mt-2 font-serif text-xl text-[#76152D]">
                Bespoke Tier Sketching
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#573A38]">
                Receive a hand-drawn elevation matched to your linen colours, floral stems,
                and reception plinth height.
              </p>
            </div>
            <div>
              <span className="font-serif text-xl text-[#B90826]">03</span>
              <h3 className="mt-2 font-serif text-xl text-[#76152D]">
                Chilled Venue Setup
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#573A38]">
                White-glove refrigerated transport and on-site floral placement coordinated
                directly with your wedding planner.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Six Handcrafted Bridal Decoration Techniques */}
      <section className="bg-white py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-2xl mb-11">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-2">
              Bridal Surface Artistry
            </p>
            <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.85rem)] leading-tight text-[#76152D]">
              Six signature finishing &amp; decoration techniques
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DECORATION_TECHNIQUE_CARDS_6.map((tech) => (
              <article
                key={tech.title}
                className="rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#B90826]">
                    {tech.finish}
                  </p>
                  <h3 className="mt-2 font-serif text-xl text-[#76152D]">{tech.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#573A38]">
                    {tech.note}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToConsultation()}
                  className="mt-5 self-start text-xs font-semibold tracking-[0.1em] uppercase text-[#B90826] hover:text-[#76152D] border-b border-[#B90826]/40 pb-0.5"
                >
                  Discuss for Your Cake
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Wedding Consultation Form (Form 3) */}
      <section
        id="wedding-consultation-section"
        className="scroll-mt-20 py-16 sm:py-24 px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-[1040px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-2">
              Wedding Consultation Request
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] leading-tight text-[#76152D]">
              Reserve your tasting &amp; bridal design date
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#573A38]">
              Share your venue, guest count, and preferred consultation format below.
            </p>
          </div>

          <WeddingConsultationForm preselectedStyle={selectedStyleForForm} />
        </div>
      </section>
    </div>
  );
}
