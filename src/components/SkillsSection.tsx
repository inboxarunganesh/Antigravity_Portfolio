import { SKILL_GROUPS, TOOLKIT_MARQUEE } from '../data/portfolio'
import { Reveal } from './Reveal'

export function SkillsSection() {
  const marqueeItems = [...TOOLKIT_MARQUEE, ...TOOLKIT_MARQUEE]

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-pad border-t border-[var(--ln)]"
    >
      <div className="site-container">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="eyebrow">Skills &amp; Toolkit</p>
            <h2 id="skills-heading" className="mt-2 h2-section">
              Languages, web &amp; tools
            </h2>
          </div>
          <p className="text-[15.5px] leading-[25px] text-[var(--t2)] max-w-[400px]">
            Technologies and engineering fundamentals I work with day to day.
          </p>
        </Reveal>

        {/* Clean hairline-divided skill groups */}
        <div className="divide-y divide-[var(--ln)] border-y border-[var(--ln)]">
          {SKILL_GROUPS.map((group, idx) => (
            <Reveal key={group.category} delay={idx * 0.05}>
              <div className="py-6 grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] gap-4 md:gap-8 items-start">
                <div>
                  <h3 className="text-[16.5px] leading-[24px] font-medium text-[var(--ink)]">
                    {group.category}
                  </h3>
                  <p className="text-[13.5px] leading-[20px] text-[var(--t3)] mt-0.5">
                    {group.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center rounded-full px-3.5 py-1.5 text-[14px] leading-none font-medium bg-[var(--soft)] text-[var(--ink)] border border-[var(--ln)] hover:border-[var(--ln-strong)] transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Subtle monochrome toolkit marquee echoing the reference rhythm */}
      <div className="mt-14 marquee-mask" aria-hidden="true">
        <div className="marquee-track py-2">
          {marqueeItems.map((label, idx) => (
            <span
              key={`${label}-${idx}`}
              className="text-[20px] max-[760px]:text-[17px] font-medium tracking-[-0.02em] text-[var(--t3)] opacity-70 whitespace-nowrap select-none"
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
