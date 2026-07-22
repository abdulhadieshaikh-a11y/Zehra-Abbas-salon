'use client';

import { motion } from 'framer-motion';

export default function BrushDivider({ className = '', color = '#C9A24B', delay = 0 }) {
  return (
    <svg
      viewBox="0 0 480 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M2 14 C 70 3, 130 22, 200 12 C 260 3, 320 20, 380 10 C 410 5, 440 14, 478 8"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: 'easeInOut', delay }}
      />
    </svg>
  );
}
