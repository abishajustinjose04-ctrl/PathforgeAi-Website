import { useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { CursorFog } from './components/CursorFog';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndProblem } from './components/AboutAndProblem';
import { SolutionAndJourney } from './components/SolutionAndJourney';
import { ModuleShowcase } from './components/ModuleShowcase';
import { TechAndDemo } from './components/TechAndDemo';
import { ValueAndRoadmap } from './components/ValueAndRoadmap';
import { RepoDeveloperContact } from './components/RepoDeveloperContact';
import {
  ScreenshotLightbox,
  type LightboxImage,
} from './components/ScreenshotLightbox';
import { MODULES } from './data/pathforgeData';

export default function App() {
  const [activeModuleId, setActiveModuleId] = useState<string>(MODULES[0].id);
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);
  const demoVideoRef = useRef<HTMLVideoElement | null>(null);

  const handleWatchDemo = () => {
    const demoSection = document.getElementById('demo');
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      demoVideoRef.current?.play().catch(() => {
        // Browsers may block unmuted autoplay; native controls remain accessible.
      });
    }, 500);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FAF9FF] text-[#211B32]">
        <AmbientBackdrop />
        <CursorFog />
        <Navbar />

        <main>
          <HeroSection onWatchDemo={handleWatchDemo} />
          <AboutAndProblem />
          <SolutionAndJourney
            onSelectModule={setActiveModuleId}
            onOpenLightbox={setLightboxImage}
          />
          <ModuleShowcase
            activeModuleId={activeModuleId}
            onSelectModule={setActiveModuleId}
            onOpenLightbox={setLightboxImage}
          />
          <TechAndDemo
            videoRef={demoVideoRef}
            onWatchDemo={handleWatchDemo}
            onOpenLightbox={setLightboxImage}
          />
          <ValueAndRoadmap />
          <RepoDeveloperContact />
        </main>

        <ScreenshotLightbox
          image={lightboxImage}
          onClose={() => setLightboxImage(null)}
        />
      </div>
    </MotionConfig>
  );
}
