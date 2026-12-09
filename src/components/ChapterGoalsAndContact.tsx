import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import gsap from 'gsap';
import { AVAILABILITY, PROFILE, VISION_AND_GOALS } from '../data/portfolioData';

const TIMELINE_EVENTS = [
  {
    period: '2025',
    title: 'District-Level Taekwondo Silver & SSC (83%)',
    description:
      'Won a District-level Taekwondo silver medal alongside completing SSC with 83%—building resilience, discipline, and focus.',
  },
  {
    period: '2025 – 2026',
    title: 'HSC at SM Shetty Junior College (65.50%)',
    description:
      'Completed higher secondary studies while exploring Python, HTML/CSS, MySQL, and early software prototypes.',
  },
  {
    period: '2026 – 2029',
    title: 'B.Sc. IT at DG Ruparel College & Campus Coders',
    description:
      'Currently in 1st Year B.Sc. IT. Founded and manage Campus Coders, growing from 30+ to ~85 peak members across college.',
  },
  {
    period: '3–5 YEAR VISION',
    title: 'Python Developer, Tech Educator & Startup Explorer',
    description:
      'Grow into a skilled Python/software developer, launch a tech-focused Instagram page, build a reputation as a tech educator, and explore starting a startup.',
  },
];

interface ChapterGoalsAndContactProps {
  onNavigate: (targetId: string) => void;
}

export function ChapterGoalsAndContact({ onNavigate }: ChapterGoalsAndContactProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.journey-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 78%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div ref={sectionRef} className="relative z-10">
      {/* Section 05: Journey, Goals & Honest Challenges */}
      <section id="goals" className="bg-[#030303] px-[var(--gutter)] pt-20 pb-28">
        <div className="flex items-center justify-between border-t border-white/[0.06] pt-5 font-mono text-[10px] tracking-[1.2px] text-[#9d9d9d]">
          <span className="text-[#c9c9c9]">05 / DIRECTION &amp; TIMELINE</span>
          <span className="hidden sm:inline">3–5 YEAR VISION</span>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-[9%]">
          {/* Left Column: Roles, Startup Energy, MANGOS & Honest Growth Areas */}
          <div className="journey-reveal">
            <h2 className="text-[clamp(35px,3.5vw,57px)] font-bold leading-[1.1] tracking-[-0.04em] text-[#f1eee8]">
              Where I&apos;m <em className="accent-serif font-normal">headed.</em>
            </h2>

            <div className="mt-8 space-y-3 pt-6">
              <span className="block font-mono text-[9px] tracking-[1.2px] text-[#ff8c59]">
                PREFERRED CAREER DIRECTIONS
              </span>
              {VISION_AND_GOALS.roles.map((role) => (
                <div
                  key={role.rank}
                  className="flex items-baseline justify-between border-b border-white/[0.06] py-2.5 text-sm"
                >
                  <span className="text-[#f1eee8]">
                    <span className="mr-3 font-mono text-[10px] text-[#ff8c59]">{role.rank}</span>
                    {role.title}
                  </span>
                  <span className="font-mono text-[10px] text-[#aaa9a4]">{role.status}</span>
                </div>
              ))}
            </div>

            <p className="mt-6 text-[13px] leading-[1.75] text-[#aaa9a4]">
              {VISION_AND_GOALS.environment}
            </p>

            <div className="mt-6 border-t border-[#ccdcf5]/14 pt-5">
              <span className="block font-mono text-[9px] tracking-[1.2px] text-[#9d9d9d]">
                ASPIRATIONAL COMPANIES (MANGOS)
              </span>
              <p className="mt-2 font-mono text-xs text-[#f1eee8]">
                {VISION_AND_GOALS.aspirationalCompanies.join(' · ')}
              </p>
            </div>

            <div className="mt-6 border-t border-[#ccdcf5]/14 pt-5">
              <span className="block font-mono text-[9px] tracking-[1.2px] text-[#9d9d9d]">
                CURRENT HONEST GROWTH AREAS
              </span>
              <ul className="mt-2.5 space-y-1.5 text-[12px] leading-[1.7] text-[#aaa9a4]">
                {VISION_AND_GOALS.honestGrowthAreas.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Connected Vertical Timeline matching Sarthak's .timeline */}
          <div className="journey-reveal border-l border-[#474747] pl-8 sm:pl-9">
            {TIMELINE_EVENTS.map((ev, index) => (
              <article
                key={ev.period}
                className={`relative ${index === TIMELINE_EVENTS.length - 1 ? '' : 'pb-10'}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute top-[6px] -left-[37px] h-[9px] w-[9px] rounded-full border-2 border-[#030303] bg-[#c8c8c8] sm:-left-[41px]"
                />
                <span className="font-mono text-[10px] tracking-[1.1px] text-[#ff8c59]">
                  {ev.period}
                </span>
                <h3 className="mt-2 text-[19px] font-normal tracking-[-0.4px] text-[#f1eee8]">
                  {ev.title}
                </h3>
                <p className="mt-2 max-w-[440px] text-[13px] leading-[1.7] text-[#aaa9a4]">
                  {ev.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 06: Translucent Contact Finale over Fixed Portrait/GLSL Backdrop */}
      <section
        id="contact"
        className="px-[var(--gutter)] pt-12 pb-6"
        style={{
          background: 'linear-gradient(90deg, rgba(3,3,3,0.95) 35%, rgba(3,3,3,0.45))',
        }}
      >
        <div className="py-16 md:py-24">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[9px] tracking-[1.2px] text-[#b2b2b2]">
            <span>OPEN TO INTERNSHIPS &amp; PART-TIME</span>
            <span>·</span>
            <span>6 MONTHS PREFERRED (~15 HRS/WK)</span>
            <span>·</span>
            <span>MIN ₹5,000/MONTH</span>
          </div>

          <h2 className="mt-7 text-[clamp(48px,6.5vw,105px)] font-bold leading-[0.98] tracking-[-0.06em] text-[#f1eee8]">
            Let&apos;s build <em className="accent-serif font-normal">together.</em>
          </h2>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href={`mailto:${PROFILE.email}`}
              className="editorial-link py-3 text-[20px] tracking-[-0.5px] text-[#f1eee8] sm:text-[25px]"
            >
              <span>{PROFILE.email}</span>
              <ArrowUpRight className="h-6 w-6" />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="gradient-arrow-btn inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#4c4c4c] px-4 py-2 font-mono text-[10px] text-[#f1eee8]"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'COPIED' : 'COPY EMAIL'}</span>
            </button>
          </div>

          <p className="mt-7 max-w-xl text-[13px] leading-[1.7] text-[#aaa9a4]">
            {AVAILABILITY.status}. {AVAILABILITY.modes}.
          </p>
        </div>

        {/* Footer matching Sarthak Sharma */}
        <footer className="grid grid-cols-1 items-center gap-6 border-t border-white/[0.06] pt-8 pb-6 md:grid-cols-[1fr_auto_auto]">
          <span className="font-mono text-[11px] tracking-[1px] text-[#c9c9c9]">
            VIKHROLI (WEST), MUMBAI · B.SC. IT (2026–2029)
          </span>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 text-[11px] text-[#afafaf] transition-colors hover:text-[#ff8c59]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 text-[11px] text-[#afafaf] transition-colors hover:text-[#ff8c59]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#ff8c59] hover:underline"
            >
              <span>llms.txt</span>
            </a>
            <a
              href="/ai.md"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#ff8c59] hover:underline"
            >
              <span>ai.md</span>
            </a>
          </div>

          <button
            type="button"
            aria-label="Back to top"
            onClick={() => onNavigate('top')}
            className="gradient-arrow-btn group grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[#636363] text-[#f1eee8]"
          >
            <ArrowUp className="h-4 w-4 group-hover:-translate-y-0.5" />
          </button>

          <div className="col-span-full flex flex-wrap items-center justify-between gap-4 border-t border-[#ccdcf5]/14 pt-5 font-mono text-[9px] tracking-[0.8px] text-[#929292]">
            <span>ALL PROJECTS &amp; DETAILS VERIFIED</span>
            <span>BUILT FOR HUMANS &amp; AI CRAWLERS</span>
          </div>
        </footer>
      </section>
    </div>
  );
}
