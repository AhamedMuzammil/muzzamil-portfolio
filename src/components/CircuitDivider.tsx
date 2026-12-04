import { motion, useReducedMotion } from 'framer-motion';
import { useId } from 'react';

/** Restrained "connection line" with nodes that draws in when it enters the viewport. */
export default function CircuitDivider({ className = '', tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  const id = useId().replace(/:/g, '');
  const reduce = useReducedMotion();
  const nodeFill = tone === 'dark' ? '#0C0C0C' : '#FFFFFF';
  const path = 'M0 20 H180 L200 6 H300 L320 20 H400 L420 34 H520 L540 20 H720';
  const nodes: [number, number][] = [
    [180, 20],
    [300, 6],
    [420, 34],
    [540, 20],
  ];
  return (
    <svg viewBox="0 0 720 40" className={className} fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`g${id}`} x1="0" x2="720" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#646973" stopOpacity="0" />
          <stop offset="0.25" stopColor="#BBCCD7" stopOpacity="0.5" />
          <stop offset="0.5" stopColor="#B600A8" />
          <stop offset="0.75" stopColor="#7621B0" stopOpacity="0.7" />
          <stop offset="1" stopColor="#646973" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={path}
        stroke={`url(#g${id})`}
        strokeWidth="1.5"
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.6, ease: [0.25, 0.1, 0.25, 1] }}
      />
      {nodes.map(([x, y], i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={y}
          r="4"
          fill={nodeFill}
          stroke="#B600A8"
          strokeWidth="1.5"
          initial={reduce ? false : { opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.4, delay: 0.5 + i * 0.25 }}
        />
      ))}
    </svg>
  );
}
