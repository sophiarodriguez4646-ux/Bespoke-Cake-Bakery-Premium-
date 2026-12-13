import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CakeCrownEmblem } from './BrandMark';

interface FinalCtaSectionProps {
  onEnquire?: () => void;
}

export function FinalCtaSection({ onEnquire }: FinalCtaSectionProps) {
  return (
    <section className="relative bg-[#F3D4D5] py-16 sm:py-24 px-5 sm:px-8 lg:px-12 overflow-hidden">
      <div className="max-w-[1040px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative bg-[#FFF9F6] rounded-[32px] sm:rounded-[48px] border border-[#E8C9CC] px-6 sm:px-14 py-12 sm:py-16 text-center shadow-[0_20px_50px_-22px_rgba(118,21,45,0.22)]"
        >
          <div className="flex justify-center mb-5">
            <CakeCrownEmblem className="w-10 h-10" accentColor="#B90826" strokeColor="#76152D" />
          </div>

          <h2 className="font-serif text-[clamp(2rem,4vw,3.3rem)] leading-[1.1] text-[#76152D] max-w-2xl mx-auto">
            Every special moment deserves a{' '}
            <span className="font-script text-[clamp(2.6rem,5vw,4.1rem)] text-[#B90826] font-normal px-1">
              beautiful cake.
            </span>
          </h2>

          <p className="mt-4 text-base sm:text-[17px] text-[#573A38] max-w-lg mx-auto">
            Let&apos;s make your next celebration a little sweeter.
          </p>

          <div className="mt-8 flex justify-center">
            {onEnquire ? (
              <button
                type="button"
                onClick={onEnquire}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#B90826] hover:bg-[#76152D] active:scale-[0.98] text-white text-xs font-semibold tracking-[0.14em] uppercase shadow-[0_12px_26px_-10px_rgba(185,8,38,0.55)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] focus-visible:ring-offset-2"
              >
                <span>LET&apos;S CREATE YOUR CAKE</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <a
                href="/contact#custom-cake"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#B90826] hover:bg-[#76152D] active:scale-[0.98] text-white text-xs font-semibold tracking-[0.14em] uppercase shadow-[0_12px_26px_-10px_rgba(185,8,38,0.55)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] focus-visible:ring-offset-2"
              >
                <span>LET&apos;S CREATE YOUR CAKE</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
