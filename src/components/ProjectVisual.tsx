import {
  Activity,
  ArrowDown,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  FileText,
  FileUp,
  Sparkles,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { Project } from '../data/portfolio';
import renderServerless from '../assets/3d/project-serverless.webp';
import renderQuiz from '../assets/3d/project-quiz.webp';

const renders = {
  serverless: {
    src: renderServerless,
    alt: 'Illustrative 3D render: a file dropping into a storage bucket, flowing to a compute module, a permissions shield and a log scroll',
  },
  quiz: {
    src: renderQuiz,
    alt: 'Illustrative 3D render: documents dissolving through a glass prism into quiz cards with question marks and check marks',
  },
} as const;

/*
 * Illustrative, icon-based graphics for each project. These are deliberately
 * abstract compositions — NOT screenshots — and are labelled as such.
 */

const radius = 'rounded-[40px] sm:rounded-[50px] md:rounded-[60px]';

const palettes = {
  serverless: {
    a: 'radial-gradient(120% 120% at 0% 0%, rgba(182,0,168,0.55) 0%, rgba(24,1,31,0.9) 55%, #0f0f10 100%)',
    b: 'radial-gradient(120% 120% at 100% 100%, rgba(118,33,176,0.6) 0%, rgba(24,1,31,0.85) 55%, #0f0f10 100%)',
    c: 'linear-gradient(160deg, #18011F 0%, #2a0730 45%, #3a1458 75%, #4a1f10 100%)',
  },
  quiz: {
    a: 'radial-gradient(120% 120% at 0% 0%, rgba(190,76,0,0.55) 0%, rgba(31,10,1,0.9) 55%, #0f0f10 100%)',
    b: 'radial-gradient(120% 120% at 100% 100%, rgba(182,0,168,0.5) 0%, rgba(24,1,31,0.85) 55%, #0f0f10 100%)',
    c: 'linear-gradient(160deg, #1f0a01 0%, #3a1205 40%, #3a0d3d 75%, #241046 100%)',
  },
} as const;

function IconBubble({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1.5 sm:gap-2">
      <span className="grid h-9 w-9 place-items-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur sm:h-12 sm:w-12 lg:h-14 lg:w-14">
        <Icon className="h-4 w-4 text-white sm:h-6 sm:w-6" aria-hidden="true" />
      </span>
      <span className="hidden text-center text-[10px] uppercase tracking-wider text-white/80 sm:block lg:text-xs">{label}</span>
    </div>
  );
}

function Flow({ items }: { items: { icon: LucideIcon; label: string }[] }) {
  return (
    <div className="flex flex-col items-center gap-1 sm:flex-row sm:gap-2 lg:gap-4">
      {items.map((item, i) => (
        <div key={item.label} className="flex flex-col items-center gap-1 sm:flex-row sm:gap-2 lg:gap-4">
          <IconBubble icon={item.icon} label={item.label} />
          {i < items.length - 1 && (
            <>
              <ArrowDown className="h-3 w-3 text-white/60 sm:hidden" aria-hidden="true" />
              <ArrowRight className="hidden h-4 w-4 shrink-0 text-white/60 sm:block sm:-mt-6" aria-hidden="true" />
            </>
          )}
        </div>
      ))}
    </div>
  );
}

const visuals = {
  serverless: {
    bottom: {
      caption: 'S3 upload → Lambda → CloudWatch Logs',
      items: [
        { icon: FileUp, label: 'S3 Upload' },
        { icon: Zap, label: 'Lambda' },
        { icon: Activity, label: 'Logs' },
      ],
    },
  },
  quiz: {
    bottom: {
      caption: 'Document → questions → evaluation',
      items: [
        { icon: FileText, label: 'PDF / Text' },
        { icon: Sparkles, label: 'Generate' },
        { icon: CheckCircle2, label: 'Evaluate' },
      ],
    },
  },
} as const;

type Slot = 'bottom';

function SmallPanel({ project, slot, height }: { project: Project; slot: Slot; height: string }) {
  const v = visuals[project.visual][slot];
  return (
    <figure
      className={`relative flex w-full flex-col items-center justify-center gap-2 overflow-hidden bg-[#111] px-4 sm:gap-3 sm:px-6 ${radius}`}
      style={{ height }}
    >
      <div aria-hidden="true" className="absolute inset-0" style={{ background: palettes[project.visual].b }} />
      <div aria-hidden="true" className="tech-grid absolute inset-0" />
      <div className="relative">
        <Flow items={[...v.items]} />
      </div>
      <figcaption className="relative hidden px-4 text-center text-[11px] font-light uppercase tracking-widest text-white/70 md:block lg:text-xs">
        {v.caption}
      </figcaption>
    </figure>
  );
}

function FeaturePanel({ project }: { project: Project }) {
  const Icon = project.visual === 'serverless' ? Zap : BrainCircuit;
  return (
    <figure className={`relative flex h-full min-h-full flex-col overflow-hidden p-5 sm:p-8 md:p-10 lg:p-12 ${radius}`}>
      <div aria-hidden="true" className="absolute inset-0" style={{ background: palettes[project.visual].c }} />
      <div aria-hidden="true" className="tech-grid absolute inset-0" />
      <Icon
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 -right-6 h-28 w-28 text-white/[0.06] sm:h-48 sm:w-48 md:h-64 md:w-64"
        strokeWidth={1}
      />
      <figcaption className="relative mb-3 text-[10px] font-medium uppercase tracking-[0.25em] text-white/60 sm:mb-5 sm:text-xs md:text-sm">
        Key Features
      </figcaption>
      <ul className="relative flex flex-col gap-2.5 sm:gap-4 md:gap-5">
        {project.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 sm:gap-3">
            <CheckCircle2 className="mt-[0.15em] h-3.5 w-3.5 shrink-0 text-[#e9b8ff] sm:h-5 sm:w-5" aria-hidden="true" />
            <span className="font-light leading-snug text-white" style={{ fontSize: 'clamp(0.72rem, 1.45vw, 1.2rem)' }}>
              {feature}
            </span>
          </li>
        ))}
      </ul>
      <span className="relative mt-auto pt-4 text-[9px] uppercase tracking-[0.2em] text-white/40 sm:text-[10px] md:text-xs">
        Illustrative graphic · not a screenshot
      </span>
    </figure>
  );
}

function RenderPanel({ project, height }: { project: Project; height: string }) {
  const r = renders[project.visual];
  return (
    <figure className={`group/render relative w-full overflow-hidden bg-[#111] ${radius}`} style={{ height }}>
      <img
        src={r.src}
        alt={r.alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/render:scale-[1.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.16), inset 0 0 0 1px rgba(255,255,255,0.06)' }}
      />
      <figcaption className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/50 px-2.5 py-1 text-[8px] uppercase tracking-[0.2em] text-white/75 backdrop-blur sm:bottom-4 sm:text-[10px]">
        Illustration
      </figcaption>
    </figure>
  );
}

export default function ProjectVisual({ project }: { project: Project }) {
  return (
    <div className="flex gap-3 sm:gap-4">
      <div className="flex w-[40%] flex-col gap-3 sm:gap-4">
        <RenderPanel project={project} height="clamp(130px, 14vw, 210px)" />
        <SmallPanel project={project} slot="bottom" height="clamp(160px, 18vw, 290px)" />
      </div>
      <div className="w-[60%]">
        <FeaturePanel project={project} />
      </div>
    </div>
  );
}
