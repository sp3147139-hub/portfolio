import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';

const AboutSection = lazy(() =>
  import('./components/sections/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const SkillsSection = lazy(() =>
  import('./components/sections/SkillsSection').then((m) => ({ default: m.SkillsSection }))
);
const ProjectsSection = lazy(() =>
  import('./components/sections/ProjectsSection').then((m) => ({ default: m.ProjectsSection }))
);
const EducationSection = lazy(() =>
  import('./components/sections/EducationSection').then((m) => ({ default: m.EducationSection }))
);
const CertificationsSection = lazy(() =>
  import('./components/sections/CertificationsSection').then((m) => ({
    default: m.CertificationsSection,
  }))
);
const ContactSection = lazy(() =>
  import('./components/sections/ContactSection').then((m) => ({ default: m.ContactSection }))
);

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080B14] text-slate-100 flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#2563EB] focus:text-white focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          <HeroSection />
          <Suspense fallback={<div className="min-h-[40vh]" aria-hidden="true" />}>
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <EducationSection />
            <CertificationsSection />
            <ContactSection />
          </Suspense>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
