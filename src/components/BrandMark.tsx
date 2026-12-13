interface BrandMarkProps {
  variant?: 'dark' | 'light';
}

export function CakeCrownEmblem({
  className = 'w-7 h-7',
  accentColor = '#B90826',
  strokeColor = '#76152D',
}: {
  className?: string;
  accentColor?: string;
  strokeColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Pedestal base */}
      <path
        d="M10 31.5H26M18 27.5V31.5M7.5 27.5H28.5"
        stroke={strokeColor}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Bottom tier with scalloped piping */}
      <rect
        x="9.5"
        y="19"
        width="17"
        height="8.5"
        rx="1.2"
        stroke={strokeColor}
        strokeWidth="1.4"
      />
      <path
        d="M9.5 21.5C11.5 23.2 13.5 23.2 15.2 21.5C16.8 23.2 19.2 23.2 20.8 21.5C22.5 23.2 24.5 23.2 26.5 21.5"
        stroke={accentColor}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Top tier */}
      <rect
        x="12.5"
        y="12"
        width="11"
        height="7"
        rx="1"
        stroke={strokeColor}
        strokeWidth="1.4"
      />
      {/* Cherry on top */}
      <circle cx="18" cy="8.2" r="2.6" fill={accentColor} />
      <path
        d="M18 5.6C18.5 3.6 20.3 2.4 22.2 2"
        stroke={strokeColor}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrandMark({ variant = 'dark' }: BrandMarkProps) {
  const isLight = variant === 'light';
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <CakeCrownEmblem
        className="w-7 h-7 shrink-0"
        accentColor={isLight ? '#F3D4D5' : '#B90826'}
        strokeColor={isLight ? '#FFF9F6' : '#76152D'}
      />
      <span
        className={`font-serif text-xl sm:text-[22px] tracking-tight font-semibold whitespace-nowrap ${
          isLight ? 'text-[#FFF9F6]' : 'text-[#76152D]'
        }`}
      >
        Bespoke{' '}
        <span
          className={`font-script text-[28px] sm:text-[31px] font-normal leading-none ${
            isLight ? 'text-[#F3D4D5]' : 'text-[#B90826]'
          }`}
        >
          Bakery
        </span>
      </span>
    </span>
  );
}
