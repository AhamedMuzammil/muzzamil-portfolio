import { useEffect, useRef, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';

type MagnetProps = {
  children: ReactNode;
  padding?: number;
  strength?: number;
  disabled?: boolean;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
  innerClassName?: string;
};

/**
 * Mouse-following magnetic effect. Transforms are written directly to the DOM
 * inside requestAnimationFrame, so mouse movement never triggers React re-renders.
 */
export default function Magnet({
  children,
  padding = 100,
  strength = 2,
  disabled = false,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
  className = '',
  innerClassName = '',
}: MagnetProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;
    if (!wrapper || !inner) return;

    if (disabled || reduceMotion) {
      inner.style.transform = 'translate3d(0px, 0px, 0)';
      return;
    }

    let frame = 0;
    let active = false;
    let lastEvent: MouseEvent | null = null;

    const update = () => {
      frame = 0;
      if (!lastEvent) return;
      const { left, top, width, height } = wrapper.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      const distX = Math.abs(centerX - lastEvent.clientX);
      const distY = Math.abs(centerY - lastEvent.clientY);

      if (distX < width / 2 + padding && distY < height / 2 + padding) {
        if (!active) {
          active = true;
          inner.style.transition = activeTransition;
        }
        const offsetX = (lastEvent.clientX - centerX) / strength;
        const offsetY = (lastEvent.clientY - centerY) / strength;
        inner.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
      } else if (active) {
        active = false;
        inner.style.transition = inactiveTransition;
        inner.style.transform = 'translate3d(0px, 0px, 0)';
      }
    };

    const onMouseMove = (event: MouseEvent) => {
      lastEvent = event;
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [padding, strength, disabled, reduceMotion, activeTransition, inactiveTransition]);

  return (
    <div ref={wrapperRef} className={className}>
      <div
        ref={innerRef}
        className={innerClassName}
        style={{ transform: 'translate3d(0px, 0px, 0)', transition: inactiveTransition, willChange: 'transform' }}
      >
        {children}
      </div>
    </div>
  );
}
