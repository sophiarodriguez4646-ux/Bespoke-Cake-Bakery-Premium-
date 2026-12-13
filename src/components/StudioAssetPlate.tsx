import { StudioImageAsset } from '../data/bakeryData';
import { EditorialImage } from './EditorialImage';

interface StudioAssetPlateProps {
  asset: StudioImageAsset;
  className?: string;
  loading?: 'eager' | 'lazy';
  showShootTag?: boolean;
}

export function StudioAssetPlate({
  asset,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  showShootTag = false,
}: StudioAssetPlateProps) {
  if (asset.src) {
    return (
      <EditorialImage
        src={asset.src}
        alt={asset.alt}
        loading={loading}
        fallbackTitle={asset.title}
        className={className}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={asset.alt}
      className="relative w-full h-full min-w-0 max-w-full flex flex-col justify-between p-6 bg-[radial-gradient(circle_at_22%_18%,#FFF9F6_0%,#F3D4D5_55%,#E8C9CC_100%)] text-[#76152D] select-none overflow-hidden"
    >
      {/* Subtle architectural hairline frame echoing icing work */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 border border-[#76152D]/20 rounded-md"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3.5 border border-dashed border-[#B90826]/20 rounded-sm"
      />

      <div className="relative z-10 min-w-0 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[10px] font-medium tracking-[0.14em] uppercase text-[#B90826]">
        <span className="truncate">{asset.slotId}</span>
        <span className="text-[#76152D]/70 shrink-0">{asset.aspectHint} Plate</span>
      </div>

      <div className="relative z-10 min-w-0 my-auto py-3 px-1 text-center">
        <p className="font-script text-3xl sm:text-4xl text-[#B90826] leading-none">
          Atelier Study
        </p>
        <p className="mt-2 font-serif text-base sm:text-lg leading-snug text-[#76152D] max-w-[24ch] mx-auto">
          {asset.title}
        </p>
        <p className="mt-2 text-xs leading-relaxed text-[#573A38] max-w-[30ch] mx-auto">
          {asset.stylingNote}
        </p>
      </div>

      <div className="relative z-10 min-w-0 pt-2.5 border-t border-[#76152D]/15 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[9px] tracking-[0.1em] uppercase text-[#573A38]/80">
        <span className="min-w-0 truncate flex-1">{asset.lightingNote}</span>
        {showShootTag && (
          <span className="shrink-0 text-[#B90826]">Studio Shoot Slot</span>
        )}
      </div>
    </div>
  );
}
