import { EDUCATION } from '../data/portfolio'
import { Reveal } from './Reveal'

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-16 max-[760px]:py-12 border-t border-[var(--ln)]"
    >
      <div className="site-container">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] gap-6 md:gap-8 items-start">
            <div>
              <p className="eyebrow">Education</p>
              <h2
                id="education-heading"
                className="mt-2 text-[28px] leading-[1.2] font-medium tracking-[-0.02em] text-[var(--ink)]"
              >
                Academic background
              </h2>
            </div>

            <div className="divide-y divide-[var(--ln)] border-y border-[var(--ln)]">
              {EDUCATION.map((item) => (
                <div
                  key={item.degree}
                  className="py-5 grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto] gap-2 sm:gap-6 items-baseline"
                >
                  <div>
                    <h3 className="text-[17px] leading-[25px] font-medium text-[var(--ink)]">
                      {item.degree}
                    </h3>
                    <p className="text-[15px] leading-[23px] text-[var(--t2)] mt-0.5">
                      {item.institution}
                    </p>
                  </div>
                  <span className="text-[14.5px] text-[var(--t3)] tabular-nums shrink-0">
                    {item.year}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
