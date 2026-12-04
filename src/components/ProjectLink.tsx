import { ArrowUpRight, Github, Layers } from 'lucide-react';
import type { Project } from '../data/portfolio';

const pillBase =
  'inline-flex items-center gap-2 whitespace-nowrap rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] sm:px-10 sm:py-3.5 sm:text-base';

/** Ghost "Live Project" button — rendered only when a verified URL exists. */
export function LiveProjectButton({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${pillBase} transition-colors duration-200 hover:bg-[#D7E2EA]/10`}>
      Live Project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}

/**
 * Honest project action:
 *  - verified live URL  -> "Live Project"
 *  - verified repo URL  -> "View Source"
 *  - neither            -> non-clickable label describing the project focus
 */
export default function ProjectLink({ project }: { project: Project }) {
  if (project.liveUrl) return <LiveProjectButton href={project.liveUrl} />;
  if (project.sourceUrl) {
    return (
      <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className={`${pillBase} transition-colors duration-200 hover:bg-[#D7E2EA]/10`}>
        <Github className="h-4 w-4" aria-hidden="true" /> View Source
      </a>
    );
  }
  return (
    <span className={`${pillBase} cursor-default border-[#D7E2EA]/40 text-[#D7E2EA]/80`} title="Project focus">
      <Layers className="h-4 w-4" aria-hidden="true" />
      {project.focus}
    </span>
  );
}
