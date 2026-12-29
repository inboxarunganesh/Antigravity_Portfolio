import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { EXPERIENCE } from '../data/portfolio'
import { Reveal } from './Reveal'

export function ExperienceSection() {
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
                Web development internship, remote consulting, and freelance client projects.
              </p>
            </div>
            <Link
              to="/experience"
              className="btn-pan-ghost h-10 px-4 text-[14px] self-start md:self-auto group"
            >
              <span>View experience</span>
              <ArrowRight
                size={15}
                strokeWidth={1.9}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        <div className="divide-y divide-[var(--pan-line)] border-b border-[var(--pan-line)]">
          {EXPERIENCE.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <Link
                to="/experience"
                className="group py-6 -mx-4 px-4 rounded-[10px] grid grid-cols-1 min-[761px]:grid-cols-[52px_minmax(0,1.05fr)_minmax(0,0.85fr)_minmax(0,1fr)] gap-x-5 gap-y-2.5 items-center transition-colors duration-200 hover:bg-white/[0.03]"
              >
                {/* Circular Logo / Monogram */}
                <div className="w-11 h-11 rounded-full overflow-hidden border border-white/15 bg-white flex items-center justify-center shrink-0">
                  {item.logo ? (
                    <img
                      src={item.logo}
                      alt={`${item.company} logo`}
                      className="w-full h-full object-contain rounded-full"
                    />
                  ) : (
                    <span className="w-full h-full bg-[#1f1f1f] text-white flex items-center justify-center text-[14px] font-medium">
                      {item.monogram}
                    </span>
                  )}
                </div>

                {/* Company + Dates */}
                <div className="min-w-0">
                  <h3 className="text-[17px] leading-[24px] font-medium text-[var(--pan-text)] group-hover:text-white transition-colors">
                    {item.company}
                  </h3>
                  <p className="text-[14px] leading-[21px] text-[var(--pan-muted)] tabular-nums">
                    {item.period} · {item.employmentType}
                  </p>
                </div>

                {/* Role */}
                <div className="min-w-0 text-[15.5px] leading-[23px] text-white/85">
                  {item.role}
                </div>

                {/* Compact Tags */}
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
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
