import { Award, Building2, CalendarDays, GraduationCap, MapPin } from 'lucide-react';
import type { ReactNode } from 'react';
import FadeIn from '../components/FadeIn';
import { certifications, education, internship } from '../data/portfolio';

const divider = { borderTop: '1px solid rgba(12, 12, 12, 0.15)' };

function Meta({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[#0C0C0C]/60" style={{ fontSize: 'clamp(0.75rem, 1.2vw, 0.95rem)' }}>
      {icon}
      {children}
    </span>
  );
}

function BlockLabel({ index, title, note }: { index: string; title: string; note?: string }) {
  return (
    <FadeIn className="md:sticky md:top-10 md:self-start">
      <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#0C0C0C]/40 sm:text-sm">{index}</p>
      <h3 className="mt-1 font-black uppercase leading-none tracking-tight text-[#0C0C0C]" style={{ fontSize: 'clamp(1.6rem, 2vw, 1.75rem)' }}>
        {title}
      </h3>
      {note && <p className="mt-2 text-xs font-light uppercase tracking-widest text-[#0C0C0C]/50 sm:text-sm">{note}</p>}
    </FadeIn>
  );
}

const iconCls = 'h-3.5 w-3.5 sm:h-4 sm:w-4';

export default function BackgroundSection() {
  return (
    <section
      id="background"
      aria-labelledby="background-heading"
      className="relative z-20 -mt-10 rounded-t-[40px] bg-white px-5 py-20 text-[#0C0C0C] sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn
        as="h2"
        y={40}
        id="background-heading"
        className="mb-16 text-center font-black uppercase leading-none tracking-tight text-[#0C0C0C] sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Background
      </FadeIn>

      <div className="mx-auto flex max-w-5xl flex-col gap-16 sm:gap-20 md:gap-24">
        {/* Internship */}
        <div className="grid gap-6 md:grid-cols-[270px_1fr] md:gap-12">
          <BlockLabel index="A" title="Internship" />
          <FadeIn as="article" delay={0.1} className="flex flex-col gap-3 sm:gap-4" aria-labelledby="internship-role">
            <h4 id="internship-role" className="font-medium uppercase leading-tight" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>
              {internship.role}
            </h4>
            <div className="flex flex-wrap gap-x-5 gap-y-1.5">
              <Meta icon={<Building2 className={iconCls} aria-hidden="true" />}>{internship.organization}</Meta>
              <Meta icon={<MapPin className={iconCls} aria-hidden="true" />}>{internship.location}</Meta>
              <Meta icon={<CalendarDays className={iconCls} aria-hidden="true" />}>{internship.date}</Meta>
            </div>
            <p className="max-w-2xl font-light leading-relaxed" style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)', opacity: 0.6 }}>
              {internship.description}
            </p>
            <ul aria-label="Tools used" className="mt-1 flex flex-wrap gap-2">
              {internship.tools.map((tool) => (
                <li key={tool} className="rounded-full border border-[#0C0C0C]/25 px-3 py-1 text-[0.65rem] uppercase tracking-wider sm:text-xs">
                  {tool}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>

        {/* Education */}
        <div className="grid gap-6 md:grid-cols-[270px_1fr] md:gap-12">
          <BlockLabel index="B" title="Education" />
          <ol className="flex flex-col">
            {education.map((edu, i) => (
              <FadeIn
                as="li"
                key={edu.short}
                delay={i * 0.1}
                className={`flex items-start gap-5 sm:gap-8 ${i === 0 ? 'pb-8 sm:pb-10' : 'py-8 sm:py-10'}`}
                style={i > 0 ? divider : undefined}
              >
                <span
                  aria-hidden="true"
                  className="w-[2.6em] shrink-0 font-black leading-none text-[#0C0C0C]"
                  style={{ fontSize: 'clamp(1.8rem, 5vw, 64px)' }}
                >
                  {edu.short}
                </span>
                <div className="flex min-w-0 flex-col gap-1.5 sm:gap-2">
                  <h4 className="font-medium uppercase leading-tight" style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.6rem)' }}>
                    {edu.qualification} <span className="sr-only">({edu.short})</span>
                  </h4>
                  <p className="font-light leading-relaxed" style={{ fontSize: 'clamp(0.85rem, 1.4vw, 1.1rem)', opacity: 0.7 }}>
                    {edu.institution}
                    {edu.university && (
                      <>
                        <br />
                        {edu.university}
                      </>
                    )}
                  </p>
                  <div className="flex flex-wrap gap-x-5 gap-y-1.5">
                    <Meta icon={<CalendarDays className={iconCls} aria-hidden="true" />}>{edu.duration}</Meta>
                    {edu.result && <Meta icon={<GraduationCap className={iconCls} aria-hidden="true" />}>{edu.result}</Meta>}
                  </div>
                </div>
              </FadeIn>
            ))}
          </ol>
        </div>

        {/* Certifications */}
        <div className="grid gap-6 md:grid-cols-[270px_1fr] md:gap-12">
          <BlockLabel index="C" title="Certifications" note="Course certificates" />
          <ul className="flex flex-col">
            {certifications.map((cert, i) => (
              <FadeIn
                as="li"
                key={cert.title}
                delay={i * 0.1}
                className={`flex items-start gap-4 sm:gap-6 ${i === 0 ? 'pb-6 sm:pb-8' : 'py-6 sm:py-8'}`}
                style={i > 0 ? divider : undefined}
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#0C0C0C] sm:h-12 sm:w-12">
                  <Award className="h-5 w-5 text-white sm:h-6 sm:w-6" aria-hidden="true" />
                </span>
                <div className="flex min-w-0 flex-col gap-1">
                  <h4 className="font-medium leading-snug" style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.35rem)' }}>
                    {cert.title}
                  </h4>
                  <p className="text-[#0C0C0C]/60" style={{ fontSize: 'clamp(0.75rem, 1.2vw, 0.95rem)' }}>
                    {cert.issuer} · {cert.date}
                  </p>
                </div>
              </FadeIn>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
