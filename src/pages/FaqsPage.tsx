import { useState } from 'react';
import { ArrowRight, ChevronDown, Search } from 'lucide-react';
import {
  EXPANDED_FAQ_KNOWLEDGE,
  EXPANSION_STUDIO_ASSETS,
  FAQ_KNOWLEDGE_CATEGORIES,
} from '../data/expansionData';
import { PageRoute, filterFaqs } from '../utils/bakeryLogic';
import { StudioAssetPlate } from '../components/StudioAssetPlate';
import { FrostingSectionReveal, IcingRibbonDivider } from '../components/FrostingMotion';

interface FaqsPageProps {
  onNavigate: (route: PageRoute, hashTarget?: string) => void;
}

export function FaqsPage({ onNavigate }: FaqsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'kfaq-1': true,
    'kfaq-5': true,
  });

  const visibleFaqs = filterFaqs(
    EXPANDED_FAQ_KNOWLEDGE,
    selectedCategory,
    searchQuery,
  );

  const toggleFaq = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAllVisible = () => {
    const next: Record<string, boolean> = { ...openIds };
    visibleFaqs.forEach((f) => {
      next[f.id] = true;
    });
    setOpenIds(next);
  };

  const collapseAllVisible = () => {
    const next: Record<string, boolean> = { ...openIds };
    visibleFaqs.forEach((f) => {
      next[f.id] = false;
    });
    setOpenIds(next);
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  return (
    <div className="bg-[#FFF9F6] min-h-screen">
      {/* FAQ Header + Supporting Studio Tasting Box Photo */}
      <section className="bg-white py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <FrostingSectionReveal className="lg:col-span-6">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-3">
              Studio Knowledge Centre · 28 Questions
            </p>
            <h1 className="font-serif text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.06] text-[#76152D]">
              Frequently asked questions{' '}
              <span className="font-script text-[clamp(2.8rem,4.9vw,4.3rem)] text-[#B90826] font-normal block mt-1 leading-[0.88]">
                before you enquire.
              </span>
            </h1>
            <p className="mt-5 text-base sm:text-[17px] leading-[1.75] text-[#573A38] max-w-[52ch]">
              Browse answers on lead times, custom colour matching, ingredients, wedding
              tastings, venue delivery, booking deposits, and storage care. Where exact
              terms vary by booking, illustrative portfolio notes are clearly marked.
            </p>
          </FrostingSectionReveal>

          <FrostingSectionReveal delay={0.08} className="lg:col-span-6 min-w-0">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch min-w-0">
              <div className="sm:col-span-6 min-w-0 flex rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] p-2.5">
                <div className="w-full aspect-[4/3] sm:aspect-auto sm:h-full min-h-[240px] overflow-hidden rounded-lg">
                  <StudioAssetPlate
                    asset={EXPANSION_STUDIO_ASSETS.faqTastingAtelier}
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="sm:col-span-6 min-w-0 flex rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] p-2.5">
                <div className="w-full aspect-[4/3] sm:aspect-auto sm:h-full min-h-[240px] overflow-hidden rounded-lg">
                  <StudioAssetPlate
                    asset={EXPANSION_STUDIO_ASSETS.faqStudioConsultation}
                    showShootTag
                  />
                </div>
              </div>
            </div>
          </FrostingSectionReveal>
        </div>

        {/* Search Input & 7 Category Filter Tabs */}
        <div className="max-w-[1320px] mx-auto mt-12 pt-8 border-t border-[#E8C9CC] space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative w-full md:max-w-md">
              <label htmlFor="faq-knowledge-search" className="sr-only">
                Search frequently asked questions
              </label>
              <Search
                className="w-4 h-4 text-[#76152D]/60 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="faq-knowledge-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search booking, allergies, tasting boxes, storage..."
                className="w-full rounded-full border border-[#E8C9CC] bg-[#FFF9F6] pl-11 pr-4 py-3 text-sm text-[#573A38] placeholder:text-[#573A38]/45 focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
              />
            </div>

            <div className="flex items-center gap-3 text-xs">
              <button
                type="button"
                onClick={expandAllVisible}
                className="font-semibold uppercase tracking-[0.08em] text-[#76152D] hover:text-[#B90826]"
              >
                Expand All
              </button>
              <span className="text-[#D98D9B]" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                onClick={collapseAllVisible}
                className="font-semibold uppercase tracking-[0.08em] text-[#76152D] hover:text-[#B90826]"
              >
                Collapse All
              </button>
            </div>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter FAQs by category"
          >
            {FAQ_KNOWLEDGE_CATEGORIES.map((category) => {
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
        </div>
      </section>

      {/* Expandable 28-FAQ List */}
      <section className="py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[980px] mx-auto">
          <div className="flex items-center justify-between mb-6 text-xs text-[#573A38]/85">
            <p className="tabular-nums">
              Showing {visibleFaqs.length} of {EXPANDED_FAQ_KNOWLEDGE.length} questions
              {selectedCategory !== 'All' ? ` · ${selectedCategory}` : ''}
            </p>
            {(selectedCategory !== 'All' || searchQuery.trim() !== '') && (
              <button
                type="button"
                onClick={resetFilters}
                className="font-semibold uppercase tracking-[0.1em] text-[#B90826] hover:text-[#76152D]"
              >
                Reset Search &amp; Filter
              </button>
            )}
          </div>

          {visibleFaqs.length === 0 ? (
            <div className="rounded-2xl border border-[#E8C9CC] bg-white p-10 text-center">
              <p className="font-script text-4xl text-[#B90826]">No matching questions</p>
              <h2 className="mt-2 font-serif text-2xl text-[#76152D]">
                Didn&apos;t find that exact topic?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#573A38] max-w-md mx-auto">
                Clear your search to browse all 28 studio questions, or message our team
                directly via Contact &amp; Enquiries.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-6 py-3 rounded-full border border-[#E8C9CC] hover:border-[#B90826] text-[#76152D] text-xs font-semibold tracking-[0.1em] uppercase"
                >
                  Show All 28 FAQs
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact', 'general-contact')}
                  className="px-6 py-3 rounded-full bg-[#B90826] hover:bg-[#76152D] text-white text-xs font-semibold tracking-[0.1em] uppercase"
                >
                  Ask Our Studio
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {visibleFaqs.map((item) => {
                const isOpen = Boolean(openIds[item.id]);
                const panelId = `faq-knowledge-panel-${item.id}`;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[#E8C9CC] bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FFF9F6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826]"
                    >
                      <div>
                        <span className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#B90826]">
                          {item.category}
                          {item.isSamplePolicy ? ' · Sample Portfolio Policy' : ''}
                        </span>
                        <span className="mt-1 block font-serif text-lg sm:text-xl text-[#76152D] leading-snug">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#B90826] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={panelId}
                        className="px-6 pb-6 pt-3 text-sm sm:text-[15px] leading-[1.75] text-[#573A38] border-t border-[#E8C9CC]/70"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          <IcingRibbonDivider className="w-full h-7 my-14" />

          {/* Unanswered Question Contact CTA */}
          <div className="rounded-2xl bg-[#76152D] text-[#FFF9F6] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#F3D4D5]">
                Still Have a Question?
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl leading-tight">
                Write directly to our pastry studio team.
              </h2>
              <p className="mt-2 text-sm text-[#F3D4D5]/90 max-w-[52ch]">
                Whether checking a specific celebration date, allergen detail, or venue
                delivery window, our general enquiry form puts you directly in touch.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact', 'general-contact')}
              className="shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#B90826] hover:bg-[#FFF9F6] hover:text-[#76152D] text-white text-xs font-semibold tracking-[0.12em] uppercase transition-colors whitespace-nowrap"
            >
              <span>Contact Our Studio</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
