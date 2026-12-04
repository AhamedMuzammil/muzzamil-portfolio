import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';
import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import Navbar from '../components/Navbar';
import ContactButton from '../components/ContactButton';
import { profile } from '../data/portfolio';
import portrait from '../assets/muzammil-portrait.webp';
import heroCloud from '../assets/3d/hero-cloud.webp';
import heroCubes from '../assets/3d/hero-cubes.webp';

/** Orbit ring drawn behind the portrait (never in front of the face). */
function OrbitRing() {
  return (
    <svg viewBox="0 0 400 140" className="h-auto w-full" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="orbit-grad" x1="0" x2="400" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#BBCCD7" stopOpacity="0" />
          <stop offset="0.3" stopColor="#B600A8" stopOpacity="0.7" />
          <stop offset="0.7" stopColor="#38BDF8" stopOpacity="0.55" />
          <stop offset="1" stopColor="#BBCCD7" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="70" rx="196" ry="62" stroke="url(#orbit-grad)" strokeWidth="1.2" />
      <ellipse cx="200" cy="70" rx="170" ry="50" stroke="#BBCCD7" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="2 6" />
      <circle cx="34" cy="98" r="3.5" fill="#E9B8FF" />
      <circle cx="372" cy="44" r="2.5" fill="#7DD3FC" />
    </svg>
  );
}

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  // Scroll parallax: heading lags more than the portrait → layered depth.
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const headingY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.25]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 70]);

  // Cursor-responsive ambient light (CSS vars, no re-renders).
  useEffect(() => {
    const el = heroRef.current;
    if (!el || reduceMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let frame = 0;
    let last: PointerEvent | null = null;
    const apply = () => {
      frame = 0;
      if (!last) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--sx', `${last.clientX - r.left}px`);
      el.style.setProperty('--sy', `${last.clientY - r.top}px`);
    };
    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    el.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      el.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduceMotion]);

  return (
    <header ref={heroRef} id="top" className="relative flex h-screen min-h-[560px] flex-col overflow-hidden">
      {/* Cursor-following ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{ background: 'radial-gradient(520px circle at var(--sx, 50%) var(--sy, 35%), rgba(118,33,176,0.10), transparent 65%)' }}
      />

      <Navbar />
      {/* Reserves the space the fixed navbar used to occupy — keeps the hero composition identical */}
      <div aria-hidden="true" className="h-[44px] shrink-0 md:h-[60px]" />

      <motion.div className="relative z-0 overflow-hidden" style={reduceMotion ? undefined : { y: headingY, opacity: headingOpacity }}>
        <FadeIn
          as="h1"
          delay={0.15}
          y={40}
          aria-label={`Hi, I’m ${profile.shortName} — ${profile.fullName}, ${profile.title}`}
          className="hero-heading mt-6 w-full whitespace-nowrap text-center font-black uppercase leading-none tracking-tight text-[18.5vw] sm:mt-4 sm:text-[10.6vw] md:mt-0 md:text-[11.2vw] lg:-mt-5 lg:text-[11.8vw]"
        >
          <span className="block sm:inline">Hi, i&rsquo;m</span> <span className="block sm:inline">{profile.shortName}</span>
        </FadeIn>
      </motion.div>

      <div className="relative z-20 mt-auto flex items-end justify-between gap-4 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20} className="max-w-[160px] sm:max-w-[200px] md:max-w-[220px] lg:max-w-[260px]">
          <p className="mb-2 flex items-center gap-2 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-[#D7E2EA]/60 sm:text-xs md:mb-3 md:text-sm">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B600A8] shadow-[0_0_10px_2px_rgba(182,0,168,0.6)]" aria-hidden="true" />
            {profile.title}
          </p>
          <p className="font-light uppercase leading-snug tracking-wide text-[#D7E2EA]" style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}>
            {profile.tagline}
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>

      {/* Portrait stage — same centred composition as the template */}
      <div className="absolute left-1/2 top-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[min(360px,52vh)] sm:translate-y-0 md:w-[min(440px,56vh,48vw)] lg:w-[min(520px,60vh)]">
        <motion.div className="relative" style={reduceMotion ? undefined : { y: portraitY }}>
          {/* Atmospheric glow behind the head */}
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[50%] aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2">
            <FadeIn delay={0.45} y={0} duration={1.4} className="h-full w-full">
              <div
                className="h-full w-full"
                style={{
                  background:
                    'radial-gradient(closest-side, rgba(118,33,176,0.40), rgba(182,0,168,0.14) 45%, rgba(12,12,12,0) 72%), radial-gradient(30% 30% at 68% 34%, rgba(56,189,248,0.10), transparent 70%)',
                }}
              />
            </FadeIn>
          </div>

          {/* Orbit ring sits behind the hair line */}
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[24%] w-[138%] -translate-x-1/2 -rotate-[8deg]">
            <FadeIn delay={0.8} y={0} scale={0.9} duration={1.2}>
              <OrbitRing />
            </FadeIn>
          </div>

          {/* Floating 3D objects — beside the head, never over the face; hidden on small screens */}
          <div aria-hidden="true" className="pointer-events-none absolute -left-[38%] top-[4%] hidden w-[38%] md:block">
            <FadeIn delay={0.9} x={-30} y={0} duration={1}>
              <img src={heroCloud} alt="" width={520} height={356} className="float-soft h-auto w-full" draggable={false} />
            </FadeIn>
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute -right-[32%] top-[44%] hidden w-[28%] md:block">
            <FadeIn delay={1.05} x={30} y={0} duration={1}>
              <img src={heroCubes} alt="" width={460} height={357} className="float-soft float-soft--delay h-auto w-full" draggable={false} />
            </FadeIn>
          </div>

          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            className="relative"
          >
            <FadeIn delay={0.6} y={30} scale={0.97} duration={0.9}>
              <img
                src={portrait}
                alt={`Portrait of ${profile.fullName}`}
                width={1040}
                height={959}
                loading="eager"
                decoding="async"
                draggable={false}
                className="pointer-events-none h-auto w-full select-none object-contain"
                style={{ filter: 'drop-shadow(0 30px 60px rgba(118, 33, 176, 0.28))' }}
              />
            </FadeIn>
          </Magnet>
        </motion.div>
      </div>

      {/* Soft fade that separates the portrait base from the next section (sm+, where the portrait is bottom-aligned) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[11] hidden h-[14%] bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/60 to-transparent sm:block"
      />
    </header>
  );
}
