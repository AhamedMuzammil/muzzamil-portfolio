import { motion } from 'framer-motion';
import type { CSSProperties, ElementType, ReactNode } from 'react';

type FadeInProps = {
  children?: ReactNode;
  as?: keyof JSX.IntrinsicElements;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  scale?: number;
  className?: string;
  style?: CSSProperties;
  id?: string;
  'aria-label'?: string;
  'aria-hidden'?: boolean;
};

// Cache motion components so each tag is only created once (stable identity across renders).
const motionCache = new Map<string, ElementType>();
const getMotionComponent = (tag: string): ElementType => {
  let component = motionCache.get(tag);
  if (!component) {
    component = motion.create(tag as keyof JSX.IntrinsicElements) as unknown as ElementType;
    motionCache.set(tag, component);
  }
  return component;
};

export default function FadeIn({
  children,
  as = 'div',
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  scale = 1,
  ...rest
}: FadeInProps) {
  const Component = getMotionComponent(as);
  return (
    <Component
      initial={scale === 1 ? { opacity: 0, x, y } : { opacity: 0, x, y, scale }}
      whileInView={scale === 1 ? { opacity: 1, x: 0, y: 0 } : { opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
      {...rest}
    >
      {children}
    </Component>
  );
}
