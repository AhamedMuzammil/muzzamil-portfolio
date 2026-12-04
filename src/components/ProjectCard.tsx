import { motion, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';
import { useLayoutEffect, useRef, useState } from 'react';
import { usePointerVars } from '../hooks/usePointerVars';
import ProjectLink from './ProjectLink';
import ProjectVisual from './ProjectVisual';
import type { Project } from '../data/portfolio';

type ProjectCardProps = {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
};

const STACK_OFFSET = 28;

export default function ProjectCard({ project, index, total, progress }: ProjectCardProps) {
  const reduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);
  usePointerVars(cardRef, { maxTilt: 0 }); // border light only — no tilt on large sticky cards
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  // If a card is taller than the viewport (small screens / long copy), lower its
  // sticky top so the full card is visible before the next card stacks over it.
  const [stickyTop, setStickyTop] = useState<number | null>(null);
  useLayoutEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const mq = window.matchMedia('(min-width: 768px)');
    const compute = () => {
      const base = mq.matches ? 128 : 96; // top-32 / top-24
      const fit = window.innerHeight - card.offsetHeight - index * STACK_OFFSET - 16;
      setStickyTop(fit < base ? fit : null);
    };
    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(card);
    window.addEventListener('resize', compute);
    mq.addEventListener('change', compute);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', compute);
      mq.removeEventListener('change', compute);
    };
  }, [index]);

  return (
    <div className="sticky top-24 min-h-[85vh] md:top-32" style={stickyTop !== null ? { top: stickyTop } : undefined}>
      <motion.article
        ref={cardRef}
        aria-labelledby={`project-${project.number}-title`}
        className="relative origin-top rounded-[40px] border-2 border-[#D7E2EA] p-4 shadow-[0_-30px_60px_-30px_rgba(0,0,0,0.9),0_40px_80px_-40px_rgba(118,33,176,0.35)] sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
        style={{
          scale: reduceMotion ? 1 : scale,
          top: index * STACK_OFFSET,
          background: 'radial-gradient(120% 55% at 50% 0%, rgba(118,33,176,0.12), transparent 60%), #0C0C0C',
        }}
      >
        <div className="border-light" aria-hidden="true" />
        {/* Top row */}
        <div className="flex flex-wrap items-start gap-x-5 gap-y-4 px-2 pt-1 sm:gap-x-8 sm:px-3 md:gap-x-10">
          <span aria-hidden="true" className="hero-heading shrink-0 font-black leading-none" style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}>
            {project.number}
          </span>
          <div className="flex min-w-0 flex-1 basis-[220px] flex-col gap-2 pt-1 md:pt-3">
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#D7E2EA]/60 sm:text-xs md:text-sm">{project.category}</p>
            <h3
              id={`project-${project.number}-title`}
              className="font-medium uppercase leading-tight text-[#D7E2EA]"
              style={{ fontSize: 'clamp(1.1rem, 2.3vw, 2.2rem)' }}
            >
              {project.name}
            </h3>
          </div>
          <div className={project.liveUrl || project.sourceUrl ? 'self-center' : 'hidden self-center sm:block'}>
            <ProjectLink project={project} />
          </div>
        </div>

        {/* Description + technologies */}
        <div className="mt-4 flex flex-col gap-4 px-2 sm:mt-5 sm:px-3 lg:flex-row lg:items-start lg:gap-10">
          <p
            className="max-w-3xl flex-1 font-light leading-relaxed text-[#D7E2EA]/75"
            style={{ fontSize: 'clamp(0.8rem, 1.1vw, 1.02rem)' }}
          >
            {project.description}
          </p>
          <ul aria-label="Technologies used" className="flex flex-wrap gap-2 lg:ml-auto lg:max-w-[340px] lg:justify-end">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-[#D7E2EA]/30 px-3 py-1 text-[0.65rem] uppercase tracking-wider text-[#D7E2EA] sm:text-xs"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {/* Illustrative image grid */}
        <div className="mt-5 sm:mt-6">
          <ProjectVisual project={project} />
        </div>
      </motion.article>
    </div>
  );
}
