import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ART_GALLERY, EDUCATION, LANGUAGES, type ArtGalleryItem } from '../data/portfolioData';

const PERSPECTIVES = [
  {
    id: 'build',
    index: '01',
    buttonLabel: 'Build',
    centerWord: 'STRUCTURE',
    title: 'Give an idea structure.',
    description:
      'Python backends, MySQL records, HTML/CSS prototypes, and n8n automations built hands-on to turn curiosity into working software.',
    actionLabel: 'Explore the builds',
    targetId: 'work',
  },
  {
    id: 'community',
    index: '02',
    buttonLabel: 'Community',
    centerWord: 'CONNECT',
    title: 'Grow faster together.',
    description:
      'Started Campus Coders at DG Ruparel College—growing from 30+ to ~85 peak members, forming hackathon teams, and sharing beginner repos.',
    actionLabel: 'See Campus Coders',
    targetId: 'community',
  },
  {
    id: 'discipline',
    index: '03',
    buttonLabel: 'Discipline',
    centerWord: 'CREATE',
    title: 'Sketch, train, iterate.',
    description:
      'Drawing and sketching creative ideas alongside Taekwondo training—earning a District-level Taekwondo silver medal in 2025.',
    actionLabel: 'See goals & skills',
    targetId: 'skills',
  },
];

interface ChapterStoryProps {
  onNavigate: (targetId: string) => void;
}

export function ChapterStory({ onNavigate }: ChapterStoryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeArt, setActiveArt] = useState<ArtGalleryItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const current = PERSPECTIVES[activeIndex];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 76%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!activeArt) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArt(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArt]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 bg-[#030303] px-[var(--gutter)] pt-24 pb-28"
    >
      {/* Top Hairline Label */}
      <div className="flex items-center justify-between border-t border-white/[0.06] pt-5 font-mono text-[10px] tracking-[1.2px] text-[#9d9d9d]">
        <span className="text-[#c9c9c9]">01 / THE PERSON BEHIND THE WORK</span>
        <span className="hidden sm:inline">A CONNECTED PERSPECTIVE</span>
      </div>

      {/* Main Grid: Copy Left + Signal Explorer Right */}
      <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:mt-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-[9%]">
        {/* Left Copy */}
        <div className="about-reveal">
          <h2 className="text-[clamp(34px,3.6vw,58px)] font-bold leading-[1.12] tracking-[-0.04em] text-[#f1eee8]">
            Code is
            <br />
            the starting point.
            <br />
            <em className="accent-serif font-normal">People are the point.</em>
          </h2>

          <p className="mt-7 text-[17px] leading-[1.6] text-[#d6d6d6]">
            I connect curiosity, practical code, and student communities.
          </p>

          <p className="mt-5 max-w-[480px] text-[14px] leading-[1.75] text-[#aaa9a4]">
            I&apos;m a first-year B.Sc. Information Technology student at DG Ruparel College,
            Mumbai (2026–2029), after completing HSC (65.50%) at SM Shetty Junior College and SSC
            (83%). I learn best by building things with people—and outside code, I draw, sketch,
            and compete in Taekwondo (<strong className="font-medium text-[#f1eee8]">District silver medal, 2025</strong>).
          </p>

          {/* Languages & Education concise specs */}
          <div className="mt-6 border-t border-[#ccdcf5]/14 pt-5 font-mono text-[10px] tracking-[0.9px] text-[#aaa9a4]">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {LANGUAGES.map((lang) => (
                <span key={lang.name}>
                  {lang.name.toUpperCase()} — <span className="text-[#f1eee8]">{lang.level}</span>
                </span>
              ))}
            </div>
            <p className="mt-2 text-[#8f8f8f]">
              COURSEWORK: {EDUCATION[0].detail.replace('Coursework: ', '')}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setActiveArt(ART_GALLERY[0])}
            className="editorial-link mt-7 cursor-pointer text-[#f1eee8]"
          >
            <span>Explore sketches &amp; Taekwondo visuals</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>

          <div className="mt-10 flex flex-wrap gap-4 font-mono text-[8px] tracking-[1.2px] text-[#969696]">
            <span>PYTHON LEARNER.</span>
            <span>SKETCHBOOK MIND.</span>
            <span>COMMUNITY BUILDER.</span>
          </div>
        </div>

        {/* Right Interactive Signal Explorer (Sarthak Sharma signature widget) */}
        <div className="about-reveal border border-[#ccdcf5]/16 bg-[#0b0b0b] p-6 sm:p-8">
          <div className="flex items-center justify-between font-mono text-[9px] tracking-[1.2px] text-[#9d9d9d]">
            <span>THREE SIDES. ONE PERSPECTIVE.</span>
            <span className="text-[#ff8c59]">{current.index} / 03</span>
          </div>

          {/* Interactive Geometric Visual Stage */}
          <div
            aria-hidden="true"
            className="relative my-7 flex h-[230px] items-center justify-center overflow-hidden border border-[#ccdcf5]/12 bg-[#050505]"
          >
            <div
              className="absolute h-44 w-44 rounded-full border border-[#ccdcf5]/20 transition-transform duration-500"
              style={{
                transform: `scale(${activeIndex === 0 ? 1 : activeIndex === 1 ? 1.15 : 0.9}) rotate(${activeIndex * 45}deg)`,
              }}
            />
            <div
              className="absolute h-32 w-32 rounded-full border border-dashed border-[#ff8c59]/45 transition-transform duration-500"
              style={{
                transform: `scale(${activeIndex === 1 ? 1.1 : 0.95}) rotate(${-activeIndex * 60}deg)`,
              }}
            />
            <div
              className="absolute h-20 w-20 border border-[#ccdcf5]/25 transition-transform duration-500"
              style={{
                borderRadius: activeIndex === 2 ? '0%' : '50%',
                transform: `rotate(${activeIndex * 45}deg)`,
              }}
            />
            <span className="relative z-10 font-mono text-[11px] tracking-[3px] text-[#f1eee8]">
              {current.centerWord}
            </span>
          </div>

          {/* Interactive Discipline Buttons */}
          <div role="group" aria-label="Explore Raj's perspectives" className="grid grid-cols-3 gap-2">
            {PERSPECTIVES.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex cursor-pointer items-center justify-between border px-3.5 py-2.5 text-left text-[12px] transition-all duration-200 ${
                    active
                      ? 'border-[#ff8c59]/80 bg-gradient-to-r from-[#ff8c59]/18 to-[#6366f1]/10 text-[#f1eee8]'
                      : 'border-white/10 bg-transparent text-[#aaa9a4] hover:border-[#ff8c59]/50 hover:bg-gradient-to-r hover:from-[#ff8c59]/10 hover:to-transparent hover:text-[#f1eee8]'
                  }`}
                >
                  <span>{item.buttonLabel}</span>
                  <span
                    aria-hidden="true"
                    className={`inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      active ? 'text-[#ff8c59]' : 'group-hover:text-[#ff8c59]'
                    }`}
                  >
                    ↗
                  </span>
                </button>
              );
            })}
          </div>

          {/* Dynamic Story Output */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              aria-live="polite"
              className="mt-6 border-t border-white/[0.06] pt-5"
            >
              <h3 className="text-[22px] font-semibold tracking-[-0.03em] text-[#f1eee8]">
                {current.title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.7] text-[#aaa9a4]">
                {current.description}
              </p>
              <button
                type="button"
                onClick={() => onNavigate(current.targetId)}
                className="editorial-link mt-4 cursor-pointer text-[#f1eee8]"
              >
                <span>{current.actionLabel}</span>
                <span aria-hidden="true" className="arrow-glyph">
                  ↗
                </span>
              </button>
            </motion.div>
          </AnimatePresence>

          <p className="mt-5 font-mono text-[9px] text-[#777]">Choose a perspective.</p>
        </div>
      </div>

      {/* Inline Visual Art & Taekwondo Thumbnails Row */}
      <div className="about-reveal mt-20 border-t border-[#ccdcf5]/14 pt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <span className="font-mono text-[10px] tracking-[1.2px] text-[#aaa9a4]">
            CAMPUS, TAEKWONDO 2025 &amp; CREATIVE SKETCHING
          </span>
          <span className="font-mono text-[10px] text-[#777]">CLICK TO INSPECT</span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ART_GALLERY.map((art) => (
            <button
              key={art.id}
              type="button"
              onClick={() => setActiveArt(art)}
              className="group relative flex cursor-pointer flex-col border border-[#ccdcf5]/14 bg-[#0b0b0b] text-left transition-colors hover:border-[#ff8c59]/60"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#111]">
                {!failedImages[art.id] ? (
                  <img
                    src={art.src}
                    alt={art.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [art.id]: true }))
                    }
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#161616] p-4 text-sm text-[#f1eee8]">
                    {art.title}
                  </div>
                )}
                <span className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#030303]/85 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="p-4">
                <span className="font-mono text-[9px] tracking-[1px] text-[#ff8c59]">
                  {art.tag.toUpperCase()}
                </span>
                <h4 className="mt-1 text-[16px] font-medium text-[#f1eee8]">{art.title}</h4>
                <p className="mt-1 text-[12px] leading-[1.6] text-[#aaa9a4]">{art.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal with explicit Minimise control */}
      <AnimatePresence>
        {activeArt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveArt(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden border border-[#ccdcf5]/25 bg-[#0b0b0b]"
            >
              <div className="flex items-center justify-between border-b border-[#ccdcf5]/14 bg-[#111111] px-4 py-3">
                <span className="font-mono text-[10px] tracking-[1px] text-[#ff8c59]">
                  {activeArt.tag.toUpperCase()}
                </span>
                <button
                  type="button"
                  aria-label="Minimise preview"
                  onClick={() => setActiveArt(null)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-[#1b1b1b] px-3.5 py-1.5 font-mono text-[10px] font-medium text-white transition-colors hover:border-[#ff8c59] hover:text-[#ff8c59]"
                >
                  <span>Minimise</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="overflow-auto bg-black p-2">
                <img
                  src={activeArt.src}
                  alt={activeArt.alt}
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-[66vh] w-auto object-contain"
                />
              </div>
              <div className="border-t border-[#ccdcf5]/14 p-5">
                <h4 className="text-lg font-medium text-[#f1eee8]">{activeArt.title}</h4>
                <p className="mt-1 text-xs text-[#aaa9a4]">{activeArt.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
