import { useRef } from 'react';
import { Footer } from './components/Footer';
import { Intro } from './components/Intro';
import { Navbar } from './components/Navbar';
import { SectionRail } from './components/SectionRail';
import { TechBand } from './components/TechBand';
import { useInteractions } from './hooks/useInteractions';
import { useScrollAnimations } from './hooks/useScrollAnimations';
import { useScrollProgress } from './hooks/useScrollProgress';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Education } from './sections/Education';
import { GitHub } from './sections/GitHub';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';

export function App() {
  const mainRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useSmoothScroll();
  useScrollAnimations(mainRef);
  useScrollProgress(progressRef);
  useInteractions();

  return (
    <>
      <Intro />
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="progress" ref={progressRef} aria-hidden="true" />
      <Navbar />
      <SectionRail />
      <main id="main" ref={mainRef} tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <TechBand />
        <Projects />
        <Education />
        <GitHub />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
