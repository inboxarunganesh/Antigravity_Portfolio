import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Globe } from 'lucide-react'
import { useState } from 'react'
import { PROJECTS } from '../data/portfolio'
import { Reveal } from './Reveal'

export function ProjectsSection() {
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id)
  const active = PROJECTS.find((p) => p.id === selectedId) ?? PROJECTS[0]

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-pad"
    >
      <div className="site-container">
        <Reveal className="text-center max-w-[600px] mx-auto">
          <p className="eyebrow">Projects</p>
          <h2 id="projects-heading" className="mt-2 h2-section">
            Selected work
          </h2>
          <p className="mt-3 text-[16.5px] leading-[26px] text-[var(--t2)]">
            Live client and organization websites I’ve built and contributed to.
          </p>
        </Reveal>

        {/* Filing-cabinet tab selector */}
        <Reveal delay={0.1} className="mt-10 max-w-[1000px] mx-auto">
          <div
            role="tablist"
            aria-label="Portfolio projects"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full bg-[var(--soft)] border border-[var(--ln)] mb-4"
          >
            {PROJECTS.map((project) => {
              const isSelected = project.id === active.id
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`panel-${project.id}`}
                  id={`tab-${project.id}`}
                  aria-label={project.tabLabel}
                  onClick={() => setSelectedId(project.id)}
                  className="relative inline-flex items-center gap-2 rounded-full px-4 max-[560px]:px-3 py-2 text-[14.5px] font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap"
                  style={{
                    color: isSelected ? 'var(--ink)' : 'var(--t2)',
                  }}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-active-tab"
                      transition={{
                        type: 'spring',
                        stiffness: 400,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full"
                      style={{
                        backgroundColor: 'var(--card)',
                        boxShadow: 'var(--nav-active-sh)',
                      }}
                    />
                  )}
                  <span
                    className="relative z-10 w-[22px] h-[22px] rounded-[6px] border border-[var(--ln)] flex items-center justify-center text-[10px] font-semibold tracking-tight shrink-0"
                    style={{
                      backgroundColor: isSelected ? 'var(--ink)' : 'var(--card)',
                      color: isSelected ? 'var(--ink-fg)' : 'var(--t1)',
                    }}
                    aria-hidden="true"
                  >
                    {project.badgeMonogram}
                  </span>
                  <span
                    className={`relative z-10 ${
                      isSelected ? 'inline' : 'max-[480px]:hidden'
                    }`}
                  >
                    {project.tabLabel}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Active Showcase Card */}
          <div className="surface-card p-6 max-[760px]:p-4 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                role="tabpanel"
                id={`panel-${active.id}`}
                aria-labelledby={`tab-${active.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Card Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 min-w-0">
                    <h3 className="text-[24px] min-[760px]:text-[28px] leading-[1.2] font-medium tracking-[-0.02em] text-[var(--ink)]">
                      {active.title}
                    </h3>
                    <span
                      className="hidden sm:block w-px h-5 bg-[var(--ln-strong)]"
                      aria-hidden="true"
                    />
                    <p className="text-[15.5px] leading-[22px] text-[var(--t2)]">
                      {active.tagline}
                    </p>
                  </div>

                  <a
                    href={active.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary self-start md:self-auto h-10 px-4 text-[14px]"
                  >
                    <span>Visit live site</span>
                    <ArrowUpRight size={15} strokeWidth={1.9} aria-hidden="true" />
                  </a>
                </div>

                {/* Browser Frame Mockup with Blur-on-Hover CTA */}
                <a
                  href={active.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${active.title} website`}
                  className="group relative block rounded-[12px] overflow-hidden border border-[var(--ln)] bg-[var(--soft)]"
                >
                  {/* Minimal monochrome browser bar */}
                  <div className="h-9 px-3.5 flex items-center justify-between border-b border-[var(--ln)] bg-[var(--bg-subtle)]">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-[var(--ln-strong)]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[var(--ln-strong)]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[var(--ln-strong)]" />
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[var(--soft)] text-[12px] text-[var(--t2)] max-w-[260px] truncate">
                      <Globe size={11.5} strokeWidth={1.7} aria-hidden="true" />
                      <span className="truncate">{active.displayUrl}</span>
                    </div>
                    <span className="w-10 text-right text-[11px] text-[var(--t3)] max-[520px]:hidden">
                      Live
                    </span>
                  </div>

                  {/* Screenshot preview — color comes purely from the real website */}
                  <div className="relative h-[440px] max-[900px]:h-[340px] max-[560px]:h-[240px] overflow-hidden">
                    <img
                      src={active.image}
                      alt={active.imageAlt}
                      className="w-full h-full object-cover object-top transition-all duration-500 ease-out group-hover:scale-[1.02] group-hover:blur-[6px]"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/28 transition-colors duration-400 flex items-center justify-center">
                      <span className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 inline-flex items-center gap-2 rounded-full px-5 py-2.5 bg-[#111111] text-white text-[14.5px] font-medium shadow-lg">
                        <span>Open {active.displayUrl}</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </a>

                {/* Details Row */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] gap-6 items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[13.5px] text-[var(--t2)] mb-2">
                      <span className="font-medium text-[var(--ink)]">
                        {active.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{active.role}</span>
                    </div>
                    <p className="text-[15.5px] leading-[25.5px] text-[var(--t1)]">
                      {active.description}
                    </p>
                    <ul className="mt-3.5 space-y-1.5 text-[14.5px] leading-[22.5px] text-[var(--t2)]">
                      {active.highlights.map((h, i) => (
                        <li key={i} className="flex gap-2.5">
                          <span
                            className="mt-[9px] w-1 h-1 rounded-full bg-[var(--t3)] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="md:border-l md:border-[var(--ln)] md:pl-6">
                    <p className="text-[13px] font-medium text-[var(--t3)] uppercase tracking-[0.05em] mb-3">
                      Technologies used
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {active.tech.map((t) => (
                        <span
                          key={t}
                          className="inline-flex items-center rounded-full px-3 py-1 text-[13px] font-medium bg-[var(--soft)] text-[var(--ink)] border border-[var(--ln)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Honest upcoming slot notice */}
          <div className="mt-4 rounded-[12px] border border-dashed border-[var(--ln-strong)] px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[14px] text-[var(--t2)]">
            <span>
              Additional personal full-stack and frontend projects are in progress and will be added here as they ship.
            </span>
            <a
              href="https://github.com/inboxarunganesh"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[var(--ink)] hover:underline underline-offset-4 shrink-0"
            >
              <span>Follow on GitHub</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
