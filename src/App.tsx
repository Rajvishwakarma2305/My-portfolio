/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ChapterBuilds } from './components/ChapterBuilds';
import { ChapterCommunity } from './components/ChapterCommunity';
import { ChapterGoalsAndContact } from './components/ChapterGoalsAndContact';
import { ChapterSkills } from './components/ChapterSkills';
import { ChapterStory } from './components/ChapterStory';
import { HeroSection } from './components/HeroSection';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { SceneBackdrop } from './components/SceneBackdrop';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loadingDone, setLoadingDone] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const updateProgress = () => {
      const el = progressRef.current;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      document.documentElement.style.setProperty('--scroll-p', ratio.toFixed(4));
      if (el) {
        el.style.transform = `scaleX(${ratio})`;
      }
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return () => window.removeEventListener('scroll', updateProgress);
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', () => {
      ScrollTrigger.update();
      updateProgress();
    });

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener('scroll', updateProgress);
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((targetId: string) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#030303] text-[#f1eee8]">
      {/* Fixed 2.5px gradient scroll progress indicator */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-50 h-[2.5px] w-full origin-left bg-gradient-to-r from-[#4f46e5] via-[#ff8c59] to-[#f59e0b] shadow-[0_0_12px_rgba(255,140,89,0.45)]"
        style={{ transform: 'scaleX(0)' }}
      />

      {/* Scroll-reactive ambient gradient wash */}
      <div aria-hidden="true" className="scroll-ambient-glow" />

      {!loadingDone && <LoadingScreen onComplete={() => setLoadingDone(true)} />}

      <SceneBackdrop />
      <Navbar onNavigate={handleNavigate} />

      <main id="main">
        <HeroSection ready={loadingDone} onNavigate={handleNavigate} />
        <ChapterStory onNavigate={handleNavigate} />
        <ChapterBuilds />
        <ChapterSkills />
        <ChapterCommunity />
        <ChapterGoalsAndContact onNavigate={handleNavigate} />
      </main>
    </div>
  );
}
