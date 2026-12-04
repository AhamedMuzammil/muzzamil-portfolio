import { useEffect, type RefObject } from 'react';

type Options = {
  /** Max tilt in degrees (0 disables tilt but keeps light tracking). */
  maxTilt?: number;
};

const canHover = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Tracks the pointer over an element and writes CSS custom properties
 * (--rx, --ry, --mx, --my, --px, --py, --hover) inside requestAnimationFrame.
 * No React state → no re-renders. Disabled on touch devices and for reduced motion.
 */
export function usePointerVars<T extends HTMLElement>(ref: RefObject<T>, { maxTilt = 6 }: Options = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !canHover()) return;

    let frame = 0;
    let last: PointerEvent | null = null;

    const apply = () => {
      frame = 0;
      if (!last) return;
      const r = el.getBoundingClientRect();
      const x = (last.clientX - r.left) / r.width; // 0..1
      const y = (last.clientY - r.top) / r.height;
      el.style.setProperty('--mx', `${(x * 100).toFixed(2)}%`);
      el.style.setProperty('--my', `${(y * 100).toFixed(2)}%`);
      el.style.setProperty('--px', (x * 2 - 1).toFixed(3));
      el.style.setProperty('--py', (y * 2 - 1).toFixed(3));
      if (maxTilt) {
        el.style.setProperty('--rx', `${((0.5 - y) * maxTilt * 2).toFixed(2)}deg`);
        el.style.setProperty('--ry', `${((x - 0.5) * maxTilt * 2).toFixed(2)}deg`);
      }
    };

    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onEnter = () => {
      el.classList.add('is-pointer');
      el.style.setProperty('--hover', '1');
    };
    const onLeave = () => {
      el.classList.remove('is-pointer');
      el.style.setProperty('--hover', '0');
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--px', '0');
      el.style.setProperty('--py', '0');
    };

    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref, maxTilt]);
}
