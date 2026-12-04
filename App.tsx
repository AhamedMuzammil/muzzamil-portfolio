import { MotionConfig } from 'framer-motion';
import HeroSection from './src/sections/HeroSection';
import MarqueeSection from './src/sections/MarqueeSection';
import AboutSection from './src/sections/AboutSection';
import ServicesSection from './src/sections/ServicesSection';
import ProjectsSection from './src/sections/ProjectsSection';
import BackgroundSection from './src/sections/BackgroundSection';
import ContactSection from './src/sections/ContactSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0C0C0C] font-kanit" style={{ overflowX: 'clip' }}>
        <HeroSection />
        <main>
          <MarqueeSection />
          <AboutSection />
          <ServicesSection />
          <ProjectsSection />
          <BackgroundSection />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  );
}
