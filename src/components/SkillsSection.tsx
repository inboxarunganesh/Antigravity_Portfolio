import { SKILL_GROUPS } from '../data/portfolio'
import { Reveal } from './Reveal'

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-pad border-t border-[var(--ln)]"
    >
      <div className="site-container">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="eyebrow">Technical skills</p>
            <h2 id="skills-heading" className="mt-2 h2-section">
              Languages &amp; foundations
            </h2>
          </div>
          <p className="text-[15.5px] leading-[25px] text-[var(--t2)] max-w-[420px]">
            Programming languages, frontend fundamentals, and core computer science concepts.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SKILL_GROUPS.map((group, idx) => (
            <Reveal key={group.category} delay={idx * 0.06}>
              <div className="surface-card p-6 h-full flex flex-col">
                <h3 className="text-[18px] leading-[25px] font-medium text-[var(--ink)]">
                  {group.category}
                </h3>
                <p className="text-[14px] leading-[21px] text-[var(--t3)] mt-1">
                  {group.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center rounded-full px-3 py-1 text-[13.5px] font-medium bg-[var(--soft)] text-[var(--ink)] border border-[var(--ln)]"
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
    </section>
  )
}
