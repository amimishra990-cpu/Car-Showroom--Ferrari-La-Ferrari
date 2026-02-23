'use client';

import { useRef } from 'react';
import { useScroll } from 'framer-motion';
import Navbar from '@/components/Navbar';
import LaFerrariScrollCanvas from '@/components/LaFerrariScrollCanvas';
import LaFerrariExperience from '@/components/LaFerrariExperience';
import SpecsGrid from '@/components/SpecsGrid';
import Features from '@/components/Features';
import Footer from '@/components/Footer';
import { carData } from '@/data/carData';

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <main className="bg-[var(--ferrari-black)] min-h-screen">
      <Navbar />

      {/* 
        Scroll Container: 500vh 
        This section controls the scroll playback duration.
      */}
      <section ref={containerRef} className="h-[500vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">

          {/* Background: Scroll-controlled Image Sequence */}
          <LaFerrariScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={carData.totalFrames}
            sequenceFolder={carData.sequenceFolder}
            filenamePattern={carData.filenamePattern}
          />
          {/* The canvas handles the gradient overlay internally or we can add one here if needed for better text legibility */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none z-0"></div>

          {/* Foreground: HUD Experience */}
          <LaFerrariExperience scrollYProgress={scrollYProgress} />

        </div>
      </section>

      {/* Post-Scroll Content */}
      <div className="relative z-20 bg-[var(--ferrari-black)]">
        <SpecsGrid />
        <Features />
        <Footer />
      </div>

    </main>
  );
}
