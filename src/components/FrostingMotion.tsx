import { ReactNode } from 'react';
import { motion } from 'motion/react';

export function ButtercreamSwirlDraw({
  className = 'w-44 h-12',
  strokeColor = '#B90826',
}: {
  className?: string;
  strokeColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 220 56"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <motion.path
        d="M8 38C28 16 52 14 68 30C80 42 74 52 62 46C50 40 58 18 88 18C118 18 134 38 156 38C176 38 192 22 212 24"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0.3 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.circle
        cx="212"
        cy="24"
        r="2.8"
        fill={strokeColor}
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.35, delay: 1.15 }}
      />
    </svg>
  );
}

export function IcingRibbonDivider({
  strokeColor = '#D98D9B',
  accentColor = '#B90826',
  className = 'w-full h-7',
}: {
  strokeColor?: string;
  accentColor?: string;
  className?: string;
}) {
  return (
    <div className="w-full overflow-hidden py-1" aria-hidden="true">
      <svg
        viewBox="0 0 1200 28"
        preserveAspectRatio="none"
        fill="none"
        className={className}
      >
        <motion.path
          d="M0 14 Q 30 2, 60 14 T 120 14 T 180 14 T 240 14 T 300 14 T 360 14 T 420 14 T 480 14 T 540 14 T 600 14 T 660 14 T 720 14 T 780 14 T 840 14 T 900 14 T 960 14 T 1020 14 T 1080 14 T 1140 14 T 1200 14"
          stroke={strokeColor}
          strokeWidth="1.25"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d="M0 18 Q 30 26, 60 18 T 120 18 T 180 18 T 240 18 T 300 18 T 360 18 T 420 18 T 480 18 T 540 18 T 600 18 T 660 18 T 720 18 T 780 18 T 840 18 T 900 18 T 960 18 T 1020 18 T 1080 18 T 1140 18 T 1200 18"
          stroke={accentColor}
          strokeOpacity="0.45"
          strokeWidth="0.9"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
    </div>
  );
}

export function FrostingSectionReveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.58, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function GentleCreamFloat({
  children,
  amplitude = 6,
  duration = 5.5,
  className = '',
}: {
  children: ReactNode;
  amplitude?: number;
  duration?: number;
  className?: string;
}) {
  return (
    <motion.div
      animate={{ y: [-amplitude / 2, amplitude / 2, -amplitude / 2] }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function IcingFrameOutline({
  className = '',
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 500"
      preserveAspectRatio="none"
      fill="none"
      className={`pointer-events-none ${className}`}
    >
      <motion.rect
        x="4"
        y="4"
        width="392"
        height="492"
        rx="14"
        stroke="#B90826"
        strokeOpacity="0.35"
        strokeWidth="1.2"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}
