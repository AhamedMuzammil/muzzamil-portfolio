import { useEffect, useRef } from 'react';
import TechTile from '../components/TechTile';
import CircuitDivider from '../components/CircuitDivider';
import { cloudRow, skillsRow, type TechTile as TechTileData } from '../data/techStack';
import stageBlue from '../assets/3d/stage-blue.webp';
import stageViolet from '../assets/3d/stage-violet.webp';

const tripled = (items: TechTileData[]) => [0, 1, 2].flatMap((copy) => items.map((tile, i) => ({ tile, copy, i })));

/**
 * Scroll-linked two-row 3D technology showcase.
 * Row 1 (AWS) moves right, row 2 (skills) moves left. Transforms are written
 * directly in a rAF-throttled passive scroll listener — no React re-renders.
 */
export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      if (!section || !row1Ref.current || !row2Ref.current) return;
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const offset = reduce ? 200 : (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      // Start one full set to the left (-33.333%) so the tripled strip always covers the viewport.
      row1Ref.current.style.transform = `translate3d(calc(-33.333% + ${offset - 200}px), 0, 0)`;
      row2Ref.current.style.transform = `translate3d(calc(-33.333% + ${-(offset - 200)}px), 0, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    if (reduce) return;
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="stack-heading"
      className="relative overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40"
    >
      <h2 id="stack-heading" className="sr-only">
        Cloud technologies and technical skills
      </h2>
      {/* Ambient depth behind the rows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-[70%] -translate-y-1/2"
        style={{ background: 'radial-gradient(50% 50% at 50% 50%, rgba(118,33,176,0.12), transparent 70%)' }}
      />
      <div className="relative flex flex-col gap-3">
        <div ref={row1Ref} role="list" aria-label="AWS cloud services" className="flex w-max gap-3" style={{ willChange: 'transform' }}>
          {tripled(cloudRow).map(({ tile, copy, i }) => (
            <TechTile key={`c${copy}-${i}`} tile={tile} stage={stageBlue} flip={i % 2 === 1} duplicate={copy !== 1} />
          ))}
        </div>
        <div ref={row2Ref} role="list" aria-label="Technical skills" className="flex w-max gap-3" style={{ willChange: 'transform' }}>
          {tripled(skillsRow).map(({ tile, copy, i }) => (
            <TechTile key={`s${copy}-${i}`} tile={tile} stage={stageViolet} flip={i % 2 === 0} duplicate={copy !== 1} />
          ))}
        </div>
      </div>
      <CircuitDivider className="mx-auto mt-16 w-[min(720px,80%)] sm:mt-20" />
    </section>
  );
}
