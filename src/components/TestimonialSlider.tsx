import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { SAMPLE_TESTIMONIALS } from '../data/bakeryData';

export function TestimonialSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = SAMPLE_TESTIMONIALS.length;
  const current = SAMPLE_TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section
      aria-label="Client testimonials"
      className="bg-[#FFF9F6] py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]"
    >
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-3">
              Client Notes
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] text-[#76152D]">
              Sweet words from{' '}
              <span className="font-script text-[clamp(2.5rem,4.4vw,3.8rem)] text-[#B90826] font-normal pl-1">
                our celebrations.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-[#573A38]/80 tabular-nums mr-2">
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-full border border-[#E8C9CC] bg-white hover:border-[#B90826] hover:text-[#B90826] text-[#76152D] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826]"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-full border border-[#E8C9CC] bg-white hover:border-[#B90826] hover:text-[#B90826] text-[#76152D] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826]"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Active Featured Testimonial */}
          <div className="lg:col-span-8 bg-white rounded-xl border border-[#E8C9CC] p-7 sm:p-10 lg:p-12 flex flex-col justify-between min-h-[270px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span
                    className="font-serif text-5xl leading-none text-[#D98D9B]"
                    aria-hidden="true"
                  >
                    &ldquo;
                  </span>
                  <div className="flex items-center gap-1" aria-label="Five star preview rating">
                    {[0, 1, 2, 3, 4].map((starIndex) => (
                      <Star
                        key={starIndex}
                        className="w-4 h-4 text-[#B90826] fill-[#F3D4D5]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <blockquote className="font-serif text-xl sm:text-2xl leading-[1.45] text-[#76152D]">
                  {current.quote}
                </blockquote>

                <div className="mt-7 pt-5 border-t border-[#E8C9CC] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <p className="font-serif text-base font-semibold text-[#76152D]">
                      {current.customerName}
                    </p>
                    <p className="text-xs text-[#573A38]/80 mt-0.5">
                      {current.occasion} · {current.cakeSelected}
                    </p>
                  </div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#B90826]">
                    Sample Showcase Layout
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interactive Selector Index List */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-3">
            {SAMPLE_TESTIMONIALS.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] ${
                    isSelected
                      ? 'bg-[#76152D] border-[#76152D] text-[#FFF9F6]'
                      : 'bg-white border-[#E8C9CC] text-[#573A38] hover:border-[#B90826]'
                  }`}
                >
                  <p
                    className={`text-[11px] tracking-[0.14em] uppercase ${
                      isSelected ? 'text-[#F3D4D5]' : 'text-[#B90826]'
                    }`}
                  >
                    {item.occasion}
                  </p>
                  <p
                    className={`mt-1 font-serif text-base ${
                      isSelected ? 'text-white' : 'text-[#76152D]'
                    }`}
                  >
                    {item.customerName}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
