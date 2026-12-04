import { useRef, type CSSProperties } from 'react';
import { usePointerVars } from '../hooks/usePointerVars';
import type { Expertise } from '../data/portfolio';
import type { SkillVisual } from '../data/techStack';

type SkillCardProps = { item: Expertise; visual: SkillVisual };

/**
 * One Technical Expertise row, upgraded to a layered 3D card.
 * All information is visible without hover; pointer effects are purely additive.
 */
export default function SkillCard({ item, visual }: SkillCardProps) {
  const ref = useRef<HTMLElement>(null);
  usePointerVars(ref, { maxTilt: 3 });

  return (
    <article
      ref={ref}
      aria-labelledby={`skill-${item.number}`}
      className="skill-card tilt relative items-center gap-x-5 gap-y-5 rounded-[32px] p-5 sm:gap-x-8 sm:rounded-[40px] sm:p-8 md:gap-x-10 md:gap-y-3 md:rounded-[48px] md:p-10"
      style={{ '--accent': visual.accent, '--light': `color-mix(in srgb, ${visual.accent} 12%, transparent)` } as CSSProperties}
    >
      <div className="pointer-light" aria-hidden="true" />

      <span
        aria-hidden="true"
        className="relative self-start font-black leading-none text-[#0C0C0C] [grid-area:num] md:self-center"
        style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
      >
        {item.number}
      </span>

      <h3
        id={`skill-${item.number}`}
        className="relative self-center font-medium uppercase leading-tight text-[#0C0C0C] [grid-area:head] md:self-end"
        style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
      >
        <span className="sr-only">{item.number}. </span>
        {item.name}
      </h3>

      <div className="relative flex flex-col gap-4 [grid-area:body] md:self-start">
        <p className="max-w-2xl font-light leading-relaxed text-[#0C0C0C]" style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)', opacity: 0.6 }}>
          {item.description}
        </p>
        <ul aria-label={`${item.name} topics`} className="flex flex-wrap gap-2">
          {visual.chips.map((chip) => (
            <li
              key={chip.label}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0C0C0C]/10 bg-white py-1 pl-1.5 pr-3 text-[0.65rem] font-medium uppercase tracking-wider text-[#0C0C0C]/80 shadow-[0_1px_2px_rgba(12,12,12,0.06)] sm:text-xs"
            >
              {chip.icon ? (
                <img src={chip.icon} alt="" className="h-4 w-4 rounded-[4px] object-contain sm:h-5 sm:w-5" loading="lazy" />
              ) : (
                <span className="ml-1 h-1.5 w-1.5 rounded-full" style={{ background: visual.accent }} aria-hidden="true" />
              )}
              {chip.label}
            </li>
          ))}
        </ul>
      </div>

      <figure className="skill-visual relative aspect-[16/10] overflow-hidden rounded-[24px] bg-[#101114] shadow-[0_24px_48px_-24px_rgba(12,12,12,0.55)] [grid-area:vis] sm:rounded-[32px] md:aspect-square md:rounded-[36px]">
        <img src={visual.image} alt={visual.alt} loading="lazy" decoding="async" width={760} height={760} className="h-full w-full object-cover" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.18), inset 0 0 0 1px rgba(255,255,255,0.06)',
            background: `radial-gradient(80% 60% at 50% 110%, color-mix(in srgb, ${visual.accent} 35%, transparent), transparent 70%)`,
          }}
        />
        <figcaption className="absolute bottom-3 left-3 rounded-full bg-black/45 px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] text-white/70 backdrop-blur sm:bottom-4 sm:left-4 sm:text-[10px]">
          3D illustration
        </figcaption>
      </figure>
    </article>
  );
}
