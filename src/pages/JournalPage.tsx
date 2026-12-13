import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { JOURNAL_ARTICLES, JournalArticle } from '../data/bakeryData';
import { StudioAssetPlate } from '../components/StudioAssetPlate';

interface JournalPageProps {
  activeArticleId: string | null;
  onSelectArticle: (articleId: string | null) => void;
  onEnquireFromArticle: () => void;
}

export function JournalPage({
  activeArticleId,
  onSelectArticle,
  onEnquireFromArticle,
}: JournalPageProps) {
  const savedScrollY = useRef<number>(0);

  const activeArticle: JournalArticle | undefined = activeArticleId
    ? JOURNAL_ARTICLES.find((a) => a.id === activeArticleId)
    : undefined;

  useEffect(() => {
    if (!activeArticle && savedScrollY.current > 0) {
      window.scrollTo({ top: savedScrollY.current, behavior: 'auto' });
    }
  }, [activeArticle]);

  const handleOpenArticle = (id: string) => {
    savedScrollY.current = window.scrollY;
    onSelectArticle(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToJournal = () => {
    onSelectArticle(null);
  };

  if (activeArticle) {
    return (
      <article className="bg-[#FFF9F6] min-h-screen py-12 sm:py-16 px-5 sm:px-8 lg:px-12">
        <div className="max-w-[860px] mx-auto">
          <button
            type="button"
            onClick={handleBackToJournal}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E8C9CC] bg-white hover:border-[#B90826] text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] hover:text-[#B90826] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Journal</span>
          </button>

          <header className="pb-8 border-b border-[#E8C9CC]">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#573A38]/85">
              <span className="text-[#B90826] font-semibold uppercase tracking-[0.12em]">
                {activeArticle.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.publishedLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
            </div>

            <h1 className="mt-4 font-serif text-[clamp(2rem,4vw,3.2rem)] leading-[1.08] text-[#76152D]">
              {activeArticle.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-[1.7] text-[#573A38]">
              {activeArticle.excerpt}
            </p>
            <p className="mt-4 text-xs font-medium text-[#76152D]/80">
              By {activeArticle.author}
            </p>
          </header>

          {activeArticle.coverAsset && (
            <div className="my-8 rounded-2xl border border-[#E8C9CC] bg-white p-3">
              <div className="aspect-[4/3] overflow-hidden rounded-xl">
                <StudioAssetPlate
                  asset={activeArticle.coverAsset}
                  showShootTag
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}

          <div className="mt-8 space-y-8">
            {activeArticle.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-serif text-2xl text-[#76152D]">
                  {section.heading}
                </h2>
                <p className="mt-3 text-base leading-[1.82] text-[#573A38]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <aside className="mt-10 rounded-xl border border-[#E8C9CC] bg-white p-6 sm:p-8">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#B90826]">
              Studio Note
            </p>
            <p className="mt-2 font-serif text-lg text-[#76152D] leading-relaxed">
              {activeArticle.takeaway}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onEnquireFromArticle}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B90826] hover:bg-[#76152D] text-white text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
              >
                <span>Start a Cake Enquiry</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleBackToJournal}
                className="px-6 py-3 rounded-full border border-[#E8C9CC] hover:border-[#B90826] text-[#76152D] text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
              >
                Return to All Essays
              </button>
            </div>
          </aside>
        </div>
      </article>
    );
  }

  return (
    <div className="bg-[#FFF9F6] min-h-screen">
      <section className="bg-white py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-3">
              The Bespoke Bakery Journal
            </p>
            <h1 className="font-serif text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.06] text-[#76152D]">
              Essays on flavour, craft &amp;{' '}
              <span className="font-script text-[clamp(2.8rem,4.8vw,4.2rem)] text-[#B90826] font-normal pl-1">
                celebration design.
              </span>
            </h1>
          </div>
          <p className="lg:col-span-5 text-[15px] leading-[1.7] text-[#573A38]">
            Six studio notes exploring tasting flights, copper-pan orchard compotes,
            heritage Lambeth piping, seasonal colour palettes, and wedding proportions.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 px-5 sm:px-8 lg:px-12">
        <div className="max-w-[1320px] mx-auto space-y-12">
          {/* Two Featured Visual Essays (Journal's 2 unique image slots) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {JOURNAL_ARTICLES.slice(0, 2).map((article) => (
              <article
                key={article.id}
                className="group rounded-2xl border border-[#E8C9CC] bg-white overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {article.coverAsset && (
                    <div className="aspect-[4/3] overflow-hidden border-b border-[#E8C9CC]">
                      <StudioAssetPlate
                        asset={article.coverAsset}
                        showShootTag
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center gap-2 text-xs text-[#573A38]/80">
                      <span className="text-[#B90826] font-medium">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h2 className="mt-2.5 font-serif text-2xl sm:text-[28px] leading-snug text-[#76152D]">
                      {article.title}
                    </h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#573A38]">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-7">
                  <button
                    type="button"
                    onClick={() => handleOpenArticle(article.id)}
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#B90826] hover:text-[#76152D] transition-colors"
                  >
                    <span>Read Full Essay</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Four Editorial Monograph Article Previews (Clean Typographic Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {JOURNAL_ARTICLES.slice(2).map((article, idx) => (
              <article
                key={article.id}
                className="rounded-xl border border-[#E8C9CC] bg-white p-7 flex flex-col justify-between hover:border-[#B90826] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E8C9CC]">
                    <span className="text-xs font-medium text-[#B90826]">
                      {article.category}
                    </span>
                    <span className="text-xs text-[#573A38]/80 tabular-nums">
                      Issue 0{4 - idx} · {article.readTime}
                    </span>
                  </div>
                  <h2 className="mt-4 font-serif text-2xl leading-snug text-[#76152D]">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#573A38]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E8C9CC] flex items-center justify-between">
                  <span className="text-xs text-[#573A38]/80">{article.author}</span>
                  <button
                    type="button"
                    onClick={() => handleOpenArticle(article.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#B90826] hover:text-[#76152D]"
                  >
                    <span>Read Article</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
