import Nav from '@/components/Nav';
import Motion from '@/components/Motion';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Process from '@/components/Process';
import SpotlightCardShowcase from '@/components/SpotlightCardShowcase';
import ComparisonMatrix from '@/components/ComparisonMatrix';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Faq from '@/components/Faq';
import PlatformPreview from '@/components/PlatformPreview';
import HighlightsAndNotes from '@/components/HighlightsAndNotes';
import Contact from '@/components/Contact';
import SiteFooter from '@/components/SiteFooter';

export default function Home() {
  return (
    <>
      <div className="bg-flow" aria-hidden="true">
        <i className="bg-aurora" />
        <i className="bg-aurora-2" />
        <i className="bg-beams" />
        <i className="bg-stars" />
        <i className="bg-stars-far" />
        <i className="bg-grain" />
      </div>
      <Nav />
      <Motion />
      <main>
        <Hero />
        <About />
        <Process />
        <SpotlightCardShowcase />
        <ComparisonMatrix />
        <Projects />
        <Skills />
        <Experience />
        <Faq />
        <PlatformPreview />
        <HighlightsAndNotes />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
