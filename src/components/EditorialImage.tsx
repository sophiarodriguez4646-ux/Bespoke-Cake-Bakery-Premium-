import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function EditorialImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Bespoke Bakery Creation',
  loading = 'lazy',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3D4D5] via-[#FFF9F6] to-[#E8C9CC] p-6 text-center text-[#76152D] ${className}`}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-80"
        >
          <path
            d="M14 36H34M16 36V25C16 23.8954 16.8954 23 18 23H30C31.1046 23 32 23.8954 32 25V36M19 23V17C19 15.8954 19.8954 15 21 15H27C28.1046 15 29 15.8954 29 17V23"
            stroke="#76152D"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="24" cy="11" r="2.5" fill="#B90826" />
          <path
            d="M24 8.5C24 6.5 26 5 28 4.5"
            stroke="#76152D"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
        <span className="font-serif text-sm italic tracking-wide text-[#76152D]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
