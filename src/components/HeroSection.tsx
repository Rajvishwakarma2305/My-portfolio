import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { animate, splitText, stagger } from 'animejs';

interface HeroSectionProps {
  ready: boolean;
  onNavigate: (targetId: string) => void;
}

export function HeroSection({ ready, onNavigate }: HeroSectionProps) {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!ready || hasAnimated.current || !headlineRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    hasAnimated.current = true;
    const splitter = splitText(headlineRef.current, { words: true });

    if (splitter.words.length > 0) {
      animate(splitter.words, {
        y: [34, 0],
        opacity: [0, 1],
        duration: 680,
        delay: stagger(55),
        ease: 'outExpo',
      });
    }

    return () => {
      splitter.revert();
    };
  }, [ready]);

  return (
    <>
      <section
        id="top"
        className="relative z-10 flex min-h-screen flex-col justify-between px-[var(--gutter)] pt-[128px] pb-8 md:pt-[145px] md:pb-10"
      >
        {/* Vertical Architectural Grid */}
        <div className="hero-grid" aria-hidden="true" />

        {/* Hero Topline */}
        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-[1.2px] text-[#aaa9a4]">
          <span>B.SC. IT STUDENT · PYTHON BUILDER · COMMUNITY LEAD</span>
          <span className="hidden sm:inline">VIKHROLI (WEST), MUMBAI · INDIA</span>
        </div>

        {/* Center Hero Typography */}
        <div className="relative z-10 my-auto pt-10 pb-8 md:pt-14">
          <span className="block font-mono text-[10px] tracking-[1.4px] text-[#aaa9a4]">
            FROM CURIOUS SKETCH TO WORKING CODE
          </span>

          <h1
            ref={headlineRef}
            className="mt-5 text-[clamp(48px,8.6vw,138px)] font-bold leading-[0.95] tracking-[-0.055em] text-[#f1eee8]"
          >
            Raj <em className="accent-serif font-normal">Vishwakarma</em>
          </h1>

          <div className="mt-9 flex flex-col items-start gap-7">
            <p className="max-w-lg text-[15px] leading-[1.7] text-[#d6d4ce] md:text-[17px]">
              I build Python &amp; web projects, lead Campus Coders at DG Ruparel College,
              <br className="hidden md:inline" /> and learn by shipping real ideas.
            </p>

            <div className="flex flex-wrap items-center gap-7">
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="gradient-arrow-btn group inline-flex cursor-pointer items-center gap-6 rounded-full border border-[#777] bg-[#131313]/65 px-6 py-3.5 text-[12px] font-medium text-[#f1eee8] backdrop-blur-md whitespace-nowrap shrink-0"
              >
                <span>Explore my builds</span>
                <ArrowDown className="h-4 w-4 group-hover:translate-y-1" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="editorial-link cursor-pointer text-[#f1eee8] whitespace-nowrap shrink-0"
              >
                <span>Start a conversation</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Side Presence Note matching Sarthak's hero-side-note */}
          <div className="mt-12 hidden flex-col items-end text-right font-mono text-[10px] leading-[1.8] tracking-[1.2px] text-[#aaa9a4] lg:flex">
            <span className="text-[#ff8c59]">01 / PRESENCE</span>
            <span className="mt-1 text-[#d6d4ce]">
              PYTHON &amp; MYSQL
              <br />
              CAMPUS CODERS
              <br />
              SKETCHING &amp; TAEKWONDO
            </span>
          </div>
        </div>

        {/* Hero Bottom Bar */}
        <div className="relative z-10 flex items-center justify-between pt-6 font-mono text-[9px] tracking-[1.2px] text-[#999]">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('about');
            }}
            className="group inline-flex items-center gap-4 text-[#ccc] transition-colors hover:text-[#ff8c59]"
          >
            <span className="scroll-line" aria-hidden="true" />
            <span>SCROLL TO DISCOVER</span>
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1" />
          </a>

          <span className="hidden sm:inline">DG RUPAREL COLLEGE · 2026–2029</span>
          <span className="hidden md:inline text-[#ccc]">OPEN TO INTERNSHIPS ↗</span>
        </div>
      </section>

      {/* Proof Strip directly below Hero — fewer grid lines, soft gradient background */}
      <section
        aria-label="Verified highlights"
        className="relative z-10 grid grid-cols-1 gap-8 border-t border-white/[0.06] bg-gradient-to-r from-[#0d0d10]/95 via-[#111111]/92 to-[#0d0d10]/95 px-[var(--gutter)] py-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.5fr_1fr_1fr]"
      >
        <div className="lg:pr-6">
          <strong className="text-[36px] font-bold tracking-[-1.8px] text-[#f1eee8] tabular-nums">
            05<span className="text-[#ff8c59]">+</span>
          </strong>
          <p className="mt-1 text-[11px] text-[#9d9d9d]">
            hands-on projects across Python, web &amp; n8n
          </p>
        </div>

        <div className="lg:pr-6">
          <strong className="text-[36px] font-bold tracking-[-1.8px] text-[#f1eee8] tabular-nums">
            85<span className="text-[#ff8c59]"> peak</span>
          </strong>
          <p className="mt-1 text-[11px] text-[#9d9d9d]">
            Campus Coders members grown from 30+ at DG Ruparel
          </p>
        </div>

        <div className="lg:pr-6">
          <strong className="text-[36px] font-bold tracking-[-1.8px] text-[#ff8c59] tabular-nums">
            2025
          </strong>
          <p className="mt-1 text-[11px] text-[#9d9d9d]">
            District-level Taekwondo silver medalist
          </p>
        </div>

        <a
          href="#community"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('community');
          }}
          className="group flex items-center justify-between font-mono text-[10px] leading-[1.9] tracking-[1px] text-[#c9c9c9] transition-colors hover:text-[#ff8c59]"
        >
          <span>
            THE BUILDS.
            <br />
            THE REAL LEARNING.
          </span>
          <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/[0.03] transition-all duration-300 group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-[#ff8c59] group-hover:to-[#6366f1] group-hover:text-[#030303]">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </a>
      </section>
    </>
  );
}
