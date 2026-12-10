import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { BrandIntro } from './components/BrandIntro';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SilentRisks } from './components/SilentRisks';
import { BentoServices } from './components/BentoServices';
import { InteractiveEcosystem } from './components/InteractiveEcosystem';
import { TurnkeyTimeline } from './components/TurnkeyTimeline';
import { RoleSolutions } from './components/RoleSolutions';
import { EquipmentShowcase } from './components/EquipmentShowcase';
import { LeadershipPhilosophy } from './components/LeadershipPhilosophy';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export const App: React.FC = () => {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-anthracite text-white">
      <BrandIntro />
      <Navbar />
      <main>
        <Hero />
        <SilentRisks />
        <BentoServices />
        <InteractiveEcosystem />
        <TurnkeyTimeline />
        <RoleSolutions />
        <EquipmentShowcase />
        <LeadershipPhilosophy />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default App;
