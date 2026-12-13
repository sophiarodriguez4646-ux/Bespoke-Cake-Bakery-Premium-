import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { FaqItem } from '../data/bakeryData';

interface FaqAccordionProps {
  items: FaqItem[];
  title?: string;
  subtitle?: string;
}

export function FaqAccordion({
  items,
  title = 'Frequently asked questions',
  subtitle = 'Ordering timelines, tastings, dietary care, and delivery.',
}: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="w-full">
      <div className="mb-8">
        <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-2">
          Studio Guidance
        </p>
        <h3 className="font-serif text-[clamp(1.75rem,3vw,2.45rem)] leading-tight text-[#76152D]">
          {title}
        </h3>
        <p className="mt-2 text-sm text-[#573A38]">{subtitle}</p>
      </div>

      <div className="divide-y divide-[#E8C9CC] border-y border-[#E8C9CC]">
        {items.map((item, idx) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className="py-1">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full py-4 sm:py-5 flex items-center justify-between gap-6 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] rounded-sm"
              >
                <div className="flex items-baseline gap-4 min-w-0">
                  <span className="font-serif text-sm text-[#B90826] tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-serif text-lg sm:text-xl text-[#76152D] group-hover:text-[#B90826] transition-colors">
                    {item.question}
                  </span>
                </div>
                <ChevronDown
                  aria-hidden="true"
                  className={`w-4 h-4 text-[#B90826] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-panel-${item.id}`}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-5 pl-8 sm:pl-9 pr-6 text-[15px] leading-[1.7] text-[#573A38] max-w-[68ch]">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
