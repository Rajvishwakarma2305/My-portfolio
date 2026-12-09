import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { PROFILE } from '../data/portfolioData';

export function ChapterCommunity() {
  const sectionRef = useRef<HTMLElement>(null);
  const [posterOpen, setPosterOpen] = useState(false);
  const [posterError, setPosterError] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.impact-reveal', {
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
    if (!posterOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPosterOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [posterOpen]);

  return (
    <section
      id="community"
      ref={sectionRef}
      className="relative z-10 overflow-hidden px-[var(--gutter)] pt-24 pb-24"
      style={{
        background:
          'radial-gradient(65% 55% at 80% 18%, rgba(124, 58, 237, 0.14), transparent 70%), linear-gradient(135deg, rgba(24,24,28,0.96), rgba(14,14,16,0.94))',
      }}
    >
      {/* Subtle concentric backdrop rings matching Sarthak's .impact::before */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[10%] right-[-35vw] h-[75vw] w-[75vw] rounded-full border border-[#949494]/15"
        style={{
          boxShadow:
            '0 0 0 90px rgba(148,148,148,0.04), 0 0 0 180px rgba(148,148,148,0.02)',
        }}
      />

      {/* Top Hairline Label */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#ccdcf5]/14 pt-5 font-mono text-[10px] tracking-[1.2px] text-[#9d9d9d]">
        <span className="text-[#c9c9c9]">04 / LEADERSHIP &amp; COMMUNITY</span>
        <span className="hidden sm:inline">CAMPUS CODERS · DG RUPAREL COLLEGE</span>
      </div>

      {/* Heading */}
      <div className="impact-reveal relative z-10 mt-16 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <h2 className="text-[clamp(40px,4.8vw,78px)] font-bold leading-[1.04] tracking-[-0.055em] text-[#f1eee8]">
          Started what
          <br />
          was <em className="accent-serif font-normal">missing.</em>
        </h2>
        <p className="max-w-sm text-[13px] leading-[1.7] text-[#b2b2b2] lg:mr-[5%]">
          When I noticed DG Ruparel College didn&apos;t have a coding club, I approached seniors and
          friends to create Campus Coders from scratch.
        </p>
      </div>

      {/* Monumental Numbers Row */}
      <div className="impact-reveal relative z-10 my-16 grid grid-cols-1 gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-[12%]">
        <div>
          <strong className="block text-[clamp(72px,10vw,150px)] font-bold leading-none tracking-[-0.06em] text-[#ffffff] tabular-nums">
            85<span className="text-[#ff8c59]">%</span>
          </strong>
          <h3 className="mt-5 text-[20px] font-semibold tracking-[-0.3px] text-[#f1eee8]">
            Peak Campus Coders momentum (~85 members)
          </h3>
          <p className="mt-3 max-w-[360px] text-[13px] leading-[1.7] text-[#aeaeae]">
            Grew from 30+ initial members to approximately 85 students at peak, with an active
            first-year core of ~10–15 students learning and shipping today.
          </p>
        </div>

        <div>
          <strong className="block text-[clamp(72px,10vw,150px)] font-bold leading-none tracking-[-0.06em] text-[#ffffff] tabular-nums">
            10–15
          </strong>
          <h3 className="mt-5 text-[20px] font-semibold tracking-[-0.3px] text-[#f1eee8]">
            Active first-year builders
          </h3>
          <p className="mt-3 max-w-[360px] text-[13px] leading-[1.7] text-[#aeaeae]">
            Forming hackathon teams, managing Discord &amp; WhatsApp channels, sharing beginner
            YouTube tutorials &amp; my GitHub repos, and solving bugs together.
          </p>
        </div>
      </div>

      {/* Audience Note Strip */}
      <div className="impact-reveal relative z-10 grid grid-cols-1 items-start gap-6 border-t border-[#949494]/20 pt-7 md:grid-cols-[1fr_2fr_1.2fr]">
        <span className="font-mono text-[10px] tracking-[1px] text-[#ff8c59]">
          FOUNDER &amp; COMMUNITY MANAGER
        </span>
        <p className="text-[12px] leading-[1.7] text-[#b6b6b6]">
          <strong className="font-medium text-[#dfdfdf]">Practical peer momentum:</strong>{' '}
          Connecting students across years, sharing beginner-friendly resources, and building real
          team confidence outside lectures.
        </p>
        <div className="md:text-right">
          <a
            href={PROFILE.campusCodersAnnouncement}
            target="_blank"
            rel="noreferrer"
            className="editorial-link text-[#f1eee8]"
          >
            <span>Read announcement</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Full-Width Stage Showcase featuring Raj's real Campus Coders Poster */}
      <div className="impact-reveal relative z-10 mt-16 grid grid-cols-1 items-center gap-10 border border-[#7c3aed]/35 bg-[#0b0b0b] p-6 md:grid-cols-12 md:p-10">
        <div className="md:col-span-6">
          <span className="font-mono text-[9px] font-semibold tracking-[1.2px] text-[#a78bfa]">
            CAMPUS CODERS · DG RUPAREL COLLEGE
          </span>
          <h3 className="mt-4 text-[clamp(32px,4vw,56px)] font-bold leading-[1.06] tracking-[-0.04em] text-[#f1eee8]">
            Building more than <em className="accent-serif font-normal">just code.</em>
          </h3>
          <p className="mt-4 max-w-md text-[13px] leading-[1.75] text-[#aaa9a4]">
            A coding community by students, for students—helping classmates form hackathon teams,
            navigate GitHub, and learn together on Discord and WhatsApp.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setPosterOpen(true)}
              className="gradient-arrow-btn group inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#7c3aed]/60 bg-[#131313] px-5 py-3 text-[12px] font-medium text-[#f1eee8]"
            >
              <Maximize2 className="h-3.5 w-3.5 group-hover:scale-110" />
              <span>Inspect full community poster</span>
            </button>
          </div>
        </div>

        <div className="md:col-span-6">
          <button
            type="button"
            onClick={() => setPosterOpen(true)}
            className="group relative block w-full cursor-pointer overflow-hidden border border-white/15 bg-[#050505]"
          >
            {!posterError ? (
              <img
                src={PROFILE.campusCodersPoster}
                alt="Campus Coders Build Something Amazing community poster for DG Ruparel College"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setPosterError(true)}
                className="max-h-[460px] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
              />
            ) : (
              <div className="flex h-72 items-center justify-center bg-[#151515] text-white">
                Campus Coders Poster
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Lightbox with clear sticky Minimise bar */}
      <AnimatePresence>
        {posterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setPosterOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden border border-[#ccdcf5]/25 bg-[#0b0b0b]"
            >
              <div className="flex items-center justify-between border-b border-[#ccdcf5]/14 bg-[#111111] px-4 py-3">
                <span className="font-mono text-[10px] tracking-[1px] text-[#aaa9a4]">
                  CAMPUS CODERS · DG RUPAREL COLLEGE
                </span>
                <button
                  type="button"
                  aria-label="Minimise poster"
                  onClick={() => setPosterOpen(false)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-[#1b1b1b] px-3.5 py-1.5 font-mono text-[10px] font-medium text-white transition-colors hover:border-[#ff8c59] hover:text-[#ff8c59]"
                >
                  <span>Minimise</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="overflow-auto bg-black p-2">
                <img
                  src={PROFILE.campusCodersPoster}
                  alt="Campus Coders official poster full view"
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-[78vh] w-auto object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
