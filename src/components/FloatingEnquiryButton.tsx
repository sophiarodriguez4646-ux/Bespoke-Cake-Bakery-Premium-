import { ArrowUpRight } from 'lucide-react';
import { PageRoute } from '../utils/bakeryLogic';

interface FloatingEnquiryButtonProps {
  currentRoute: PageRoute;
  onEnquire: () => void;
}

export function FloatingEnquiryButton({
  currentRoute,
  onEnquire,
}: FloatingEnquiryButtonProps) {
  if (currentRoute === '/contact') return null;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30">
      <button
        type="button"
        onClick={onEnquire}
        aria-label="Open Custom Cake Enquiry"
        className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-[#B90826] hover:bg-[#76152D] active:scale-[0.98] text-white text-[11px] sm:text-xs font-semibold tracking-[0.12em] uppercase shadow-[0_12px_28px_-8px_rgba(118,21,45,0.5)] border border-[#F3D4D5]/30 transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] focus-visible:ring-offset-2"
      >
        <span>Custom Cake Enquiry</span>
        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
