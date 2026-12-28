import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { EXPERIENCE } from '../data/portfolio'
import { Reveal } from './Reveal'

export function ExperienceSection() {
  const [expandedId, setExpandedId] = useState<string | null>(
    EXPERIENCE[0]?.id ?? null,
  )

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="dot-panel section-pad border-y border-white/10"
    >
      <div className="site-container">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-[var(--pan-line)]">
            <div>
              <p className="text-[15px] text-[var(--pan-muted)]">Experience</p>
              <h2
                id="experience-heading"
                className="mt-2 text-[clamp(32px,4vw,42px)] leading-[1.15] font-medium tracking-[-0.025em] text-[var(--pan-text)]"
              >
                Where I’ve worked
              </h2>
              <p className="mt-2.5 text-[16.5px] leading-[26px] text-[var(--pan-muted)]">
                Web development internship, remote consulting, and independent client work.
              </p>
            </div>
            <p className="text-[14px] text-[var(--pan-muted)] shrink-0">
              Select a row for details
            </p>
          </div>
        </Reveal>

        <div className="divide-y divide-[var(--pan-line)] border-b border-[var(--pan-line)]">
          {EXPERIENCE.map((item, idx) => {
            const isOpen = expandedId === item.id
            return (
              <Reveal key={item.id} delay={idx * 0.06}>
                <article className="py-6 transition-colors duration-200 hover:bg-white/[0.02] -mx-4 px-4 rounded-[10px]">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left grid grid-cols-1 min-[761px]:grid-cols-[48px_minmax(0,1fr)_minmax(0,1fr)_auto] min-[1001px]:grid-cols-[48px_minmax(0,0.85fr)_minmax(0,1fr)_minmax(0,1fr)_auto] gap-x-5 gap-y-2.5 items-center cursor-pointer"
                  >
                    {/* Monogram Badge */}
                    <div className="w-11 h-11 rounded-[10px] border border-white/15 bg-white/[0.06] flex items-center justify-center text-[13.5px] font-medium tracking-tight text-white shrink-0">
                      {item.monogram}
                    </div>

                    {/* Company + Dates */}
                    <div className="min-w-0">
                      <h3 className="text-[17.5px] leading-[24px] font-medium text-[var(--pan-text)]">
                        {item.company}
                      </h3>
                      <p className="text-[14px] leading-[21px] text-[var(--pan-muted)] tabular-nums">
                        {item.period}
                      </p>
                    </div>

                    {/* Role */}
                    <div className="min-w-0 text-[16px] leading-[24px] text-white/90">
                      {item.role}
                    </div>

                    {/* Tags (wraps neatly on tablet/mobile) */}
                    <div className="min-[761px]:col-span-3 min-[761px]:col-start-2 min-[1001px]:col-span-1 min-[1001px]:col-start-auto flex flex-wrap gap-1.5 min-[1001px]:justify-end">
                      {item.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[12.5px] leading-[20px] border border-white/15 bg-white/[0.05] text-white/80 whitespace-nowrap"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Expand chevron */}
                    <span
                      className="hidden min-[761px]:inline-flex w-8 h-8 rounded-full items-center justify-center text-white/60 transition-transform duration-300"
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      }}
                      aria-hidden="true"
                    >
                      <ChevronDown size={17} strokeWidth={1.7} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 min-[761px]:pl-[68px] pr-2 max-w-[740px]">
                          <p className="text-[15.5px] leading-[25px] text-white/85">
                            {item.summary}
                          </p>
                          <ul className="mt-3 space-y-2 text-[14.5px] leading-[23px] text-[var(--pan-muted)]">
                            {item.bullets.map((bullet, bIdx) => (
                              <li key={bIdx} className="flex gap-2.5">
                                <span
                                  className="mt-[9px] w-1 h-1 rounded-full bg-white/45 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                          {item.website && (
                            <a
                              href={item.website}
                              target="_blank"
                              rel="noreferrer"
                              className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-white/90 hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors"
                            >
                              <span>Visit {item.company}</span>
                              <ExternalLink size={13.5} aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
