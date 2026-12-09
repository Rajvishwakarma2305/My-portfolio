import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Database, Layers, Minus, Plus, Workflow, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

export function ChapterBuilds() {
  const sectionRef = useRef<HTMLElement>(null);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lostOpen, setLostOpen] = useState(false);
  const [n8nOpen, setN8nOpen] = useState(true);

  const featuredProjects = PROJECTS.filter((p) =>
    ['urbanora', 'vitalis', 'quickplay-arcade'].includes(p.id),
  );
  const lostAndFound = PROJECTS.find((p) => p.id === 'lost-and-found')!;
  const hotelN8n = PROJECTS.find((p) => p.id === 'hotel-n8n')!;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.work-reveal', {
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
    if (!modalProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalProject]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative z-10 bg-[#030303] px-[var(--gutter)] pt-12 pb-28"
    >
      {/* Top Hairline Label */}
      <div className="flex items-center justify-between border-t border-white/[0.06] pt-5 font-mono text-[10px] tracking-[1.2px] text-[#9d9d9d]">
        <span className="text-[#c9c9c9]">02 / SELECTED WORK</span>
        <span className="hidden sm:inline">THINGS I&apos;VE BUILT &amp; TINKERED WITH</span>
      </div>

      {/* Section Heading */}
      <div className="work-reveal mt-16 mb-16 flex flex-col justify-between gap-6 lg:mt-20 lg:mb-20 lg:flex-row lg:items-end">
        <h2 className="text-[clamp(40px,4.8vw,78px)] font-bold leading-[1.06] tracking-[-0.055em] text-[#f1eee8]">
          Things I&apos;ve <em className="accent-serif font-normal">built.</em>
        </h2>
        <p className="max-w-sm text-[13px] leading-[1.7] text-[#aaa9a4] lg:mr-[5%]">
          Every project below notes honestly how it was made—combining my own Python, HTML/CSS, and
          MySQL work with guided learning alongside AI tools.
        </p>
      </div>

      {/* Alternating Featured Projects (Exact Sarthak Sharma .projects layout) */}
      <div className="flex flex-col gap-20 lg:gap-24">
        {featuredProjects.map((project, idx) => {
          const flipped = idx === 1;
          return (
            <article
              key={project.id}
              className={`work-reveal grid grid-cols-1 items-center gap-8 lg:gap-[7%] ${
                flipped ? 'lg:grid-cols-[1fr_1.25fr]' : 'lg:grid-cols-[1.25fr_1fr]'
              }`}
            >
              {/* Visual Frame */}
              <div className={flipped ? 'lg:order-2' : ''}>
                <button
                  type="button"
                  onClick={() => setModalProject(project)}
                  aria-label={`Inspect ${project.title} screenshot and details`}
                  className="group relative block w-full cursor-pointer text-left"
                >
                  <div className="relative aspect-[1.35] overflow-hidden border border-[#323232] bg-[#151515] p-5 transition-colors duration-300 group-hover:border-[#999] sm:p-6">
                    <div className="relative z-10 flex items-center justify-between font-mono text-[8px] tracking-[0.8px] text-[#bdbdbd]">
                      <span>{project.categoryLabel.toUpperCase()}</span>
                      <span>{project.contextLabel.toUpperCase()}</span>
                    </div>

                    <div className="relative mt-4 h-[calc(100%-54px)] w-full overflow-hidden border border-white/10 bg-[#0b0b0b]">
                      {project.image && !failedImages[project.id] ? (
                        <img
                          src={project.image}
                          alt={project.imageAlt || project.title}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                          }
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#1a1a1a] text-[#f1eee8]">
                          {project.title}
                        </div>
                      )}
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-[#9d9d9d]/20 pt-2.5 font-mono text-[8px] tracking-[0.8px] text-[#bdbdbd]">
                      <span>{project.title.toUpperCase()}</span>
                      <span className="text-[#7d7d7d]">CLICK TO INSPECT</span>
                    </div>

                    <span className="absolute right-4 bottom-4 z-20 grid h-10 w-10 translate-y-2 place-items-center rounded-full border border-white/25 bg-[#1a1a1a] text-[#f1eee8] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-[#ff8c59] group-hover:to-[#6366f1] group-hover:text-[#030303] group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </button>
              </div>

              {/* Project Copy */}
              <div className={flipped ? 'lg:order-1' : ''}>
                <div className="mb-5 flex items-center gap-6 font-mono text-[9px] tracking-[1px] text-[#a6a6a6]">
                  <span className="text-[#ff8c59]">{project.number}</span>
                  <span>{project.categoryLabel.toUpperCase()}</span>
                </div>

                <h3 className="max-w-[430px] text-[clamp(28px,2.8vw,46px)] font-bold leading-[1.12] tracking-[-0.04em] text-[#f1eee8]">
                  {project.title} — <em className="accent-serif font-normal">{project.subtitle}</em>
                </h3>

                <p className="mt-3 text-[12px] text-[#c9c9c9]">{project.contextLabel}</p>

                <p className="mt-4 max-w-[390px] text-[13px] leading-[1.75] text-[#aaa9a4]">
                  {project.summary}
                </p>

                <p className="mt-3 max-w-[390px] text-[12px] leading-[1.65] text-[#8d8d88]">
                  {project.learningNote}
                </p>

                {/* Subtle bordered tech keywords matching Sarthak's .project-tags */}
                <div className="my-6 flex flex-wrap gap-2.5 font-mono text-[9px] text-[#9a9a9a]">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[3px] border border-[#363636] px-2 py-1"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-6">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link text-[#f1eee8]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* MORE WAYS I BUILD — Exact Sarthak .more-work expandable list for Lost & Found + n8n */}
      <div className="work-reveal mt-24 border-t border-[#ccdcf5]/14 pt-7">
        <span className="mb-6 block font-mono text-[9px] tracking-[1.2px] text-[#939393]">
          MORE WAYS I BUILD
        </span>

        {/* 04: Lost & Found */}
        <div className="border-b border-[#ccdcf5]/14">
          <a
            href={lostAndFound.links[0]?.url}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-wrap items-center justify-between gap-4 py-6 transition-colors hover:text-[#ff8c59]"
          >
            <div>
              <small className="block font-mono text-[10px] tracking-[1px] text-[#8e8e8e]">
                04 / TEAM FRONTEND PROTOTYPE · ~5–6 STUDENTS
              </small>
              <span className="mt-1 block text-lg font-semibold text-[#f1eee8] transition-colors group-hover:text-[#ff8c59]">
                Lost &amp; Found — <em className="accent-serif font-normal">Campus Inventory Page</em>
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="hidden font-mono text-[10px] text-[#969696] sm:inline">
                LOCAL PROTOTYPE · GITHUB
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-full border border-white/15 transition-all duration-300 group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-[#ff8c59] group-hover:to-[#6366f1] group-hover:text-[#030303]">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </a>

          <div className="pb-5">
            <button
              type="button"
              aria-expanded={lostOpen}
              aria-controls="lost-and-found-details"
              onClick={() => setLostOpen((prev) => !prev)}
              className="flex w-full cursor-pointer items-center justify-between py-2 text-left font-mono text-[11px] text-[#aaa9a4] transition-colors hover:text-[#ff8c59]"
            >
              <span>Inside the Lost &amp; Found prototype</span>
              {lostOpen ? (
                <Minus className="h-4 w-4 shrink-0 text-[#ff8c59]" />
              ) : (
                <Plus className="h-4 w-4 shrink-0" />
              )}
            </button>
            {lostOpen && (
              <div
                id="lost-and-found-details"
                className="mt-3 grid grid-cols-1 gap-6 border-t border-[#ccdcf5]/10 pt-4 md:grid-cols-2"
              >
                <div>
                  <p className="text-[13px] leading-[1.7] text-[#aaa9a4]">
                    {lostAndFound.summary} {lostAndFound.learningNote}
                  </p>
                  <p className="mt-2 font-mono text-[10px] text-[#ff8c59]">
                    {lostAndFound.statusNote}
                  </p>
                </div>
                <div className="border border-[#ccdcf5]/14 bg-[#0b0b0b] p-4 font-mono text-[11px]">
                  <span className="text-[#ff8c59]">INVENTORY PAGE · HTML / CSS</span>
                  <div className="mt-3 space-y-2 text-[#d6d6d6]">
                    <div className="flex justify-between border-b border-white/10 pb-1.5">
                      <span>Campus ID Card · Block B</span>
                      <span className="text-[#aaa9a4]">Matched</span>
                    </div>
                    <div className="flex justify-between border-b border-white/10 pb-1.5">
                      <span>Scientific Calculator · Lab 02</span>
                      <span className="text-[#aaa9a4]">Listed</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Notebook &amp; USB · Library</span>
                      <span className="text-[#aaa9a4]">Open</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 05: Hotel Order Management Workflow (n8n) */}
        <div className="border-b border-[#ccdcf5]/14">
          <button
            type="button"
            aria-expanded={n8nOpen}
            aria-controls="hotel-n8n-details"
            onClick={() => setN8nOpen((prev) => !prev)}
            className="flex w-full cursor-pointer flex-wrap items-center justify-between gap-4 py-6 text-left transition-colors hover:text-[#ff8c59]"
          >
            <div>
              <small className="block font-mono text-[10px] tracking-[1px] text-[#8e8e8e]">
                05 / WORKFLOW AUTOMATION · DAY 3 LEARNING N8N
              </small>
              <span className="mt-1 block text-lg font-semibold text-[#f1eee8]">
                Hotel Order Management Workflow — <em className="accent-serif font-normal">n8n</em>
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="hidden font-mono text-[10px] text-[#969696] sm:inline">
                NO PUBLIC LINK YET
              </span>
              {n8nOpen ? (
                <Minus className="h-5 w-5 shrink-0 text-[#ff8c59]" />
              ) : (
                <Plus className="h-5 w-5 shrink-0 text-[#aaa9a4]" />
              )}
            </div>
          </button>

          {n8nOpen && (
            <div
              id="hotel-n8n-details"
              className="grid grid-cols-1 items-center gap-6 border-t border-[#ccdcf5]/10 pt-5 pb-7 md:grid-cols-12"
            >
              <div className="md:col-span-5">
                <div className="inline-flex items-center gap-3 rounded border border-white/15 bg-white px-3 py-2">
                  <img
                    src={hotelN8n.image}
                    alt="n8n workflow automation mark"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-5 w-auto object-contain"
                  />
                </div>
                <p className="mt-4 text-[13px] leading-[1.7] text-[#aaa9a4]">
                  {hotelN8n.summary}
                </p>
                <p className="mt-2 font-mono text-[10px] text-[#ff8c59]">
                  {hotelN8n.learningNote}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:col-span-7">
                <div className="border border-[#ccdcf5]/14 bg-[#0b0b0b] p-3.5">
                  <span className="flex items-center gap-1.5 font-mono text-[9px] text-[#ff8c59]">
                    <Workflow className="h-3.5 w-3.5" /> 01 · COLLECT
                  </span>
                  <p className="mt-1 text-sm text-[#f1eee8]">Customer Order Input</p>
                  <p className="mt-0.5 text-[11px] text-[#8e8e8e]">
                    Name, contact, address &amp; items
                  </p>
                </div>

                <div className="border border-[#ccdcf5]/14 bg-[#0b0b0b] p-3.5">
                  <span className="flex items-center gap-1.5 font-mono text-[9px] text-[#ff8c59]">
                    <CheckCircle2 className="h-3.5 w-3.5" /> 02 · VALIDATE
                  </span>
                  <p className="mt-1 text-sm text-[#f1eee8]">Check Missing / Invalid</p>
                  <p className="mt-0.5 text-[11px] text-[#8e8e8e]">
                    Flags incomplete order records
                  </p>
                </div>

                <div className="border border-[#ccdcf5]/14 bg-[#0b0b0b] p-3.5">
                  <span className="flex items-center gap-1.5 font-mono text-[9px] text-[#ff8c59]">
                    <Database className="h-3.5 w-3.5" /> 03 · STORE
                  </span>
                  <p className="mt-1 text-sm text-[#f1eee8]">Google Sheets Sync</p>
                  <p className="mt-0.5 text-[11px] text-[#8e8e8e]">
                    Logs structured order rows
                  </p>
                </div>

                <div className="border border-[#ff8c59]/40 bg-[#ff8c59]/10 p-3.5">
                  <span className="flex items-center gap-1.5 font-mono text-[9px] text-[#ff8c59]">
                    <Layers className="h-3.5 w-3.5" /> 04 · PRIORITISE
                  </span>
                  <p className="mt-1 text-sm text-[#f1eee8]">Flag Urgent Orders</p>
                  <p className="mt-0.5 text-[11px] text-[#c9c9c9]">
                    Helps hotel staff prioritise fast
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <a
          href="https://github.com/Rajvishwakarma2305"
          target="_blank"
          rel="noreferrer"
          className="editorial-link mt-7 text-sm text-[#f1eee8]"
        >
          <span>Explore repositories on GitHub</span>
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>

      {/* Fullscreen Screenshot Inspection Modal with pinned Minimise bar */}
      <AnimatePresence>
        {modalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setModalProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden border border-[#ccdcf5]/25 bg-[#0b0b0b]"
            >
              <div className="flex shrink-0 items-center justify-between border-b border-[#ccdcf5]/14 bg-[#111111] px-4 py-3">
                <span className="font-mono text-[10px] tracking-[1px] text-[#ff8c59]">
                  {modalProject.number} · {modalProject.title.toUpperCase()}
                </span>
                <button
                  type="button"
                  aria-label="Minimise project view"
                  onClick={() => setModalProject(null)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-[#1b1b1b] px-3.5 py-1.5 font-mono text-[10px] font-medium text-white transition-colors hover:border-[#ff8c59] hover:text-[#ff8c59]"
                >
                  <span>Minimise</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="overflow-y-auto">
                {modalProject.image && (
                  <div className="bg-black p-2">
                    <img
                      src={modalProject.image}
                      alt={modalProject.imageAlt || modalProject.title}
                      referrerPolicy="no-referrer"
                      className="mx-auto max-h-[56vh] w-full object-contain"
                    />
                  </div>
                )}

                <div className="border-t border-[#ccdcf5]/14 p-6 md:p-8">
                  <span className="font-mono text-[10px] text-[#ff8c59]">
                    {modalProject.number} · {modalProject.categoryLabel.toUpperCase()}
                  </span>
                  <h3 className="mt-2 text-2xl font-bold text-[#f1eee8] md:text-3xl">
                    {modalProject.title} —{' '}
                    <em className="accent-serif font-normal">{modalProject.subtitle}</em>
                  </h3>
                  <p className="mt-3 text-sm leading-[1.75] text-[#aaa9a4]">
                    {modalProject.summary}
                  </p>
                  <p className="mt-3 text-xs leading-[1.7] text-[#8d8d88]">
                    {modalProject.learningNote}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-5 border-t border-[#ccdcf5]/14 pt-5">
                    {modalProject.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="editorial-link text-[#f1eee8]"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
