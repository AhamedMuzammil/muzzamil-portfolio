import FadeIn from '../components/FadeIn';
import SkillCard from '../components/SkillCard';
import { expertise } from '../data/portfolio';
import { skillVisuals } from '../data/techStack';

export default function ServicesSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 relative overflow-hidden rounded-t-[40px] bg-white px-4 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      {/* Soft ambient light for depth on the white surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[600px]"
        style={{ background: 'radial-gradient(60% 50% at 50% 0%, rgba(118,33,176,0.07), transparent 70%)' }}
      />
      <FadeIn
        as="h2"
        y={40}
        id="skills-heading"
        className="relative mb-16 text-center font-black uppercase leading-none tracking-tight text-[#0C0C0C] sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Technical
        <br />
        Expertise
      </FadeIn>
      <ol className="relative mx-auto flex max-w-6xl flex-col gap-5 sm:gap-6 md:gap-8">
        {expertise.map((item, i) => (
          <FadeIn as="li" key={item.number} delay={i * 0.1} y={50}>
            <SkillCard item={item} visual={skillVisuals[item.number]} />
          </FadeIn>
        ))}
      </ol>
    </section>
  );
}
