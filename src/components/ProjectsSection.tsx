import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Globe } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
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
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 max-w-[1000px] mx-auto mb-10">
          <div>
            <p className="eyebrow">Selected projects</p>
            <h2 id="projects-heading" className="mt-2 h2-section">
              Things I’ve built
            </h2>
          </div>
          <Link to="/projects" className="btn-secondary h-10 px-4 text-[14px] self-start md:self-auto group">
            <span>View all projects</span>
            <ArrowRight
              size={15}
              strokeWidth={1.85}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        {/* Filing-cabinet tab selector matching reference homepage */}
        <Reveal delay={0.08} className="max-w-[1000px] mx-auto">
          <div className="flex justify-center mb-4">
            <div
              role="tablist"
              aria-label="Selected projects preview"
              className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full bg-[var(--soft)] border border-[var(--ln)]"
            >
              {PROJECTS.map((project) => {
                const isSelected = project.id === active.id
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`home-panel-${project.id}`}
                    id={`home-tab-${project.id}`}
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
                    {project.logo ? (
                      <img
                        src={project.logo}
                        alt=""
                        className="relative z-10 w-[22px] h-[22px] rounded-full object-contain shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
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
                    )}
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
          </div>

          {/* Concise Preview Card linking to /projects/:slug */}
          <div className="surface-card p-6 max-[760px]:p-4 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                role="tabpanel"
                id={`home-panel-${active.id}`}
                aria-labelledby={`home-tab-${active.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-5">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4 min-w-0">
                    <h3 className="text-[24px] min-[760px]:text-[26px] leading-[1.2] font-medium tracking-[-0.02em] text-[var(--ink)]">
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

                  <Link
                    to={`/projects/${active.slug}`}
                    className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[var(--ink)] hover:opacity-75 transition-opacity shrink-0 group"
                  >
                    <span>Explore project</span>
                    <ArrowRight
                      size={15}
                      strokeWidth={1.9}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                <Link
                  to={`/projects/${active.slug}`}
                  aria-label={`View ${active.title} project details`}
                  className="group relative block rounded-[12px] overflow-hidden border border-[var(--ln)] bg-[var(--soft)]"
                >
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
                      Case
                    </span>
                  </div>

                  <div className="relative h-[420px] max-[900px]:h-[320px] max-[560px]:h-[230px] overflow-hidden">
                    <img
                      src={active.image}
                      alt={active.imageAlt}
                      className="w-full h-full object-cover object-top transition-all duration-500 ease-out group-hover:scale-[1.02] group-hover:blur-[6px]"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/26 transition-colors duration-400 flex items-center justify-center">
                      <span className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 inline-flex items-center gap-2 rounded-full px-5 py-2.5 bg-[#111111] text-white text-[14.5px] font-medium shadow-lg">
                        <span>View {active.tabLabel}</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
