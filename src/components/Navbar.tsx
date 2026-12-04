import { useEffect, useState } from 'react';
import FadeIn from './FadeIn';
import { navItems } from '../data/portfolio';

/**
 * Fixed top navigation.
 * Transparent over the hero (template look preserved); once the page scrolls,
 * it gains a dark blurred bar so the light links stay readable over the white
 * Skills section. Height is matched by a spacer in HeroSection so the hero
 * composition is unchanged.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <FadeIn
      as="nav"
      delay={0}
      y={-20}
      aria-label="Primary"
      className={`fixed inset-x-0 top-0 z-50 px-6 transition-all duration-300 md:px-10 ${
        scrolled
          ? 'border-b border-white/[0.06] bg-[#0C0C0C]/75 pb-3 pt-4 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.85)] backdrop-blur-xl md:pt-4'
          : 'bg-transparent pb-0 pt-6 md:pt-8'
      }`}
    >
      <ul className="flex items-center justify-between">
        {navItems.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </FadeIn>
  );
}
