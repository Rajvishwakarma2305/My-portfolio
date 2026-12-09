import { useEffect, useRef, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import gsap from 'gsap';

const DISCIPLINES = [
  {
    id: 'code',
    eyebrow: '01 / PROGRAMMING & DATABASES',
    title: 'Build solid foundations.',
    description:
      'Writing backend logic in Python, querying relational tables in MySQL, structuring pages in HTML, and practicing C programming through coursework.',
    strengths: 'Python (Good) · HTML (Good) · MySQL (Good) · C Programming (Intermediate)',
    tooling: 'Coursework: C Programming · DBMS · Combinational & Sequential Design',
    pathTitle: 'TECHNICAL FOUNDATIONS',
    steps: ['Sketch the logic', 'Write Python & SQL', 'Test & debug locally'],
  },
  {
    id: 'tools',
    eyebrow: '02 / TOOLS, DESIGN & AI WORKFLOWS',
    title: 'Ship and visualize ideas.',
    description:
      'Using Canva, Adobe Express, and PowerPoint for clean visual assets alongside VS Code, GitHub, n8n workflows, and practical AI coding partners.',
    strengths:
      'PowerPoint (Strong) · Canva (Working–Strong) · VS Code & GitHub (Working) · Git (Beginner) · n8n (Learning)',
    tooling: 'Practical experience: Google Gemini · ChatGPT · OpenAI Codex · Adobe Express',
    pathTitle: 'DESIGN & WORKFLOW CRAFT',
    steps: ['Draft layout in Canva', 'Wire workflow or UI', 'Refine with AI feedback'],
  },
  {
    id: 'people',
    eyebrow: '03 / LEADERSHIP & SOFT SKILLS',
    title: 'Bring people forward.',
    description:
      'Teamwork and leadership are my strongest assets—from founding Campus Coders to explaining beginner technical concepts and speaking with peers.',
    strengths:
      'Teamwork & Collaboration (Strongest) · Leadership (Strongest) · Community Management · Public Speaking',
    tooling: 'Creativity & Sketching · Independent Learning · Explaining Technical Concepts',
    pathTitle: 'PEOPLE & COMMUNITY',
    steps: ['Listen to peers', 'Form hackathon teams', 'Share & grow together'],
  },
];

export function ChapterSkills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const active = openIndex !== null ? DISCIPLINES[openIndex] : DISCIPLINES[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.skills-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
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

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative z-10 bg-[#030303] px-[var(--gutter)] pt-20 pb-28"
    >
      {/* Top Hairline Label */}
      <div className="flex items-center justify-between border-t border-white/[0.06] pt-5 font-mono text-[10px] tracking-[1.2px] text-[#9d9d9d]">
        <span className="text-[#c9c9c9]">03 / HOW I THINK &amp; WORK</span>
        <span className="hidden sm:inline">HONEST SKILLS &amp; STRENGTHS</span>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-[8%]">
        {/* Left Intro + Thinking Path + Overlapping 3-Circle Venn Diagram */}
        <div className="skills-reveal">
          <h2 className="text-[clamp(36px,3.6vw,56px)] font-bold leading-[1.12] tracking-[-0.04em] text-[#f1eee8]">
            How I learn.
            <br />
            <em className="accent-serif font-normal">From sketch to code.</em>
          </h2>
          <p className="mt-6 text-[13px] text-[#aaa9a4]">
            Choose a discipline. Inspect my honest skill levels.
          </p>

          {/* Dynamic Thinking Path */}
          <div aria-live="polite" className="mt-8 border-t border-white/[0.06] pt-6">
            <span className="font-mono text-[9px] tracking-[1.2px] text-[#ff8c59]">
              {active.pathTitle}
            </span>
            <ol className="mt-4 space-y-3">
              {active.steps.map((step, i) => (
                <li
                  key={`${active.id}-${step}`}
                  className="flex items-baseline gap-4 text-[15px] text-[#f1eee8]"
                >
                  <span className="font-mono text-[11px] text-[#aaa9a4]">0{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* 3-Circle Venn Diagram with CODE, DESIGN, PEOPLE placed inside 3 separate interactive circles */}
          <div className="relative mt-10 h-[230px] w-[260px]" role="group" aria-label="Discipline circles">
            {/* Circle 1: CODE (Top Left) */}
            <button
              type="button"
              onClick={() => setOpenIndex((prev) => (prev === 0 ? null : 0))}
              aria-pressed={openIndex === 0}
              className={`absolute top-0 left-0 flex h-[146px] w-[146px] cursor-pointer items-center justify-center rounded-full border transition-colors duration-300 ${
                openIndex === 0
                  ? 'border-[#ff8c59] bg-[#ff8c59]/14'
                  : 'border-[#777]/45 bg-transparent hover:border-[#ff8c59]/60'
              }`}
            >
              <span
                className={`-translate-x-3 -translate-y-3 font-mono text-[11px] font-bold tracking-[2px] transition-colors ${
                  openIndex === 0 ? 'text-[#ff8c59]' : 'text-[#e5e3dd]'
                }`}
              >
                CODE
              </span>
            </button>

            {/* Circle 2: DESIGN (Top Right) */}
            <button
              type="button"
              onClick={() => setOpenIndex((prev) => (prev === 1 ? null : 1))}
              aria-pressed={openIndex === 1}
              className={`absolute top-0 left-[102px] flex h-[146px] w-[146px] cursor-pointer items-center justify-center rounded-full border transition-colors duration-300 ${
                openIndex === 1
                  ? 'border-[#ff8c59] bg-[#ff8c59]/14'
                  : 'border-[#777]/45 bg-transparent hover:border-[#ff8c59]/60'
              }`}
            >
              <span
                className={`translate-x-3 -translate-y-3 font-mono text-[11px] font-bold tracking-[2px] transition-colors ${
                  openIndex === 1 ? 'text-[#ff8c59]' : 'text-[#e5e3dd]'
                }`}
              >
                DESIGN
              </span>
            </button>

            {/* Circle 3: PEOPLE (Bottom Center) */}
            <button
              type="button"
              onClick={() => setOpenIndex((prev) => (prev === 2 ? null : 2))}
              aria-pressed={openIndex === 2}
              className={`absolute top-[78px] left-[51px] flex h-[146px] w-[146px] cursor-pointer items-center justify-center rounded-full border transition-colors duration-300 ${
                openIndex === 2
                  ? 'border-[#ff8c59] bg-[#ff8c59]/14'
                  : 'border-[#777]/45 bg-transparent hover:border-[#ff8c59]/60'
              }`}
            >
              <span
                className={`translate-y-6 font-mono text-[11px] font-bold tracking-[2px] transition-colors ${
                  openIndex === 2 ? 'text-[#ff8c59]' : 'text-[#e5e3dd]'
                }`}
              >
                PEOPLE
              </span>
            </button>
          </div>
        </div>

        {/* Right Interactive Accordion (supports expanding and minimising on click) */}
        <div className="skills-reveal">
          {DISCIPLINES.map((item, idx) => {
            const expanded = idx === openIndex;
            return (
              <article
                key={item.id}
                className={`border-b border-white/[0.07] ${
                  idx === 0 ? 'border-t border-white/[0.07]' : ''
                }`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`skill-panel-${item.id}`}
                    onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                    className="flex w-full cursor-pointer items-center justify-between py-6 text-left text-[24px] font-semibold tracking-[-0.03em] text-[#f1eee8] transition-colors hover:text-[#ff8c59] md:text-[27px]"
                  >
                    <span>
                      <small className="mb-2 block font-mono text-[8px] tracking-[1px] text-[#a8a8a8]">
                        {item.eyebrow}
                      </small>
                      {item.title}
                    </span>
                    {expanded ? (
                      <Minus className="h-5 w-5 shrink-0 text-[#ff8c59]" />
                    ) : (
                      <Plus className="h-5 w-5 shrink-0 text-[#b9b9b9]" />
                    )}
                  </button>
                </h3>

                {expanded && (
                  <div id={`skill-panel-${item.id}`} className="pb-7 pr-4">
                    <p className="text-[13px] leading-[1.75] text-[#aaa9a4]">
                      {item.description}
                    </p>
                    <p className="mt-4 text-[12px] leading-[1.7] text-[#e0ded8]">
                      {item.strengths}
                    </p>
                    <p className="mt-2 font-mono text-[10px] leading-[1.7] text-[#9e9e9e]">
                      {item.tooling}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
