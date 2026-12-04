import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import ContactButton from '../components/ContactButton';
import CircuitDivider from '../components/CircuitDivider';
import { profile } from '../data/portfolio';

type Row = { icon: typeof Mail; label: string; value: string; href?: string; ariaLabel?: string };

const rows: Row[] = [
  { icon: Mail, label: 'Email', value: profile.email, href: profile.emailHref, ariaLabel: `Send an email to ${profile.email}` },
  { icon: Phone, label: 'Phone', value: profile.phoneDisplay, href: profile.phoneHref, ariaLabel: `Call ${profile.phoneDisplay}` },
  { icon: MapPin, label: 'Location', value: profile.location },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 relative z-30 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-10 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] rounded-t-[inherit]"
        style={{ background: 'radial-gradient(50% 60% at 50% 20%, rgba(118,33,176,0.16), transparent 70%)' }}
      />
      <FadeIn
        as="h2"
        y={40}
        id="contact-heading"
        className="hero-heading text-center font-black uppercase leading-none tracking-tight"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Contact
      </FadeIn>
      <FadeIn
        as="p"
        delay={0.1}
        y={20}
        className="mx-auto mt-6 max-w-[560px] text-center font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:mt-8"
        style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
      >
        Open to entry-level AWS Cloud Engineer opportunities. Let&rsquo;s talk.
      </FadeIn>

      <CircuitDivider className="mx-auto mt-12 w-[min(560px,80%)] sm:mt-16" />

      <ul className="relative mx-auto mt-10 max-w-5xl sm:mt-14">
        {rows.map((row, i) => {
          const Icon = row.icon;
          const content = (
            <>
              <span className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-[#D7E2EA]/50 sm:w-40 sm:text-sm">
                <Icon className="h-4 w-4" aria-hidden="true" />
                {row.label}
              </span>
              <span className="min-w-0 flex-1 break-words font-medium text-[#D7E2EA]" style={{ fontSize: 'clamp(1.05rem, 3vw, 2.6rem)' }}>
                {row.value}
              </span>
              {row.href && (
                <ArrowUpRight
                  className="hidden h-6 w-6 shrink-0 text-[#D7E2EA]/60 transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1 sm:block md:h-8 md:w-8"
                  aria-hidden="true"
                />
              )}
            </>
          );
          const cls = 'group flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:gap-6 sm:py-8';
          return (
            <FadeIn as="li" key={row.label} delay={i * 0.1} style={{ borderTop: '1px solid rgba(215, 226, 234, 0.15)' }}>
              {row.href ? (
                <a href={row.href} aria-label={row.ariaLabel} className={`${cls} rounded-none transition-opacity duration-200 hover:opacity-80`}>
                  {content}
                </a>
              ) : (
                <div className={cls}>{content}</div>
              )}
            </FadeIn>
          );
        })}
      </ul>

      <FadeIn delay={0.2} y={20} className="mt-14 flex justify-center sm:mt-20">
        <ContactButton />
      </FadeIn>

      <footer className="mx-auto mt-20 flex max-w-5xl flex-col items-center justify-between gap-4 border-t border-[#D7E2EA]/15 pt-8 text-xs uppercase tracking-widest text-[#D7E2EA]/50 sm:mt-28 sm:flex-row sm:text-sm">
        <p>
          © {new Date().getFullYear()} {profile.fullName} · {profile.title}
        </p>
        <a href="#top" className="inline-flex items-center gap-2 transition-opacity duration-200 hover:opacity-70">
          Back to top <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </a>
      </footer>
    </section>
  );
}
