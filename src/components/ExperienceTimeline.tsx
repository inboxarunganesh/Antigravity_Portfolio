import { motion, useScroll, useTransform } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { useRef } from 'react'
import { EXPERIENCE } from '../data/portfolio'
import { Reveal } from './Reveal'

export function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 72%', 'end 68%'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <div ref={containerRef} className="relative pl-16 max-[560px]:pl-14">
      {/* Dashed vertical track */}
      <div
        className="absolute left-[23px] max-[560px]:left-[19px] top-6 bottom-6 w-px border-l border-dashed border-[var(--ln-strong)]"
        aria-hidden="true"
      />
      {/* Animated scroll-progress inner line */}
      <motion.div
        style={{ scaleY: lineScale, transformOrigin: 'top center' }}
        className="absolute left-[23px] max-[560px]:left-[19px] top-6 bottom-6 w-[1.5px] bg-[var(--ink)]"
        aria-hidden="true"
      />

      <div className="space-y-12">
        {EXPERIENCE.map((item, idx) => (
          <Reveal key={item.id} delay={idx * 0.06} className="relative">
            {/* Circular logo / monogram anchored onto the timeline track */}
            <div
              className="absolute -left-16 max-[560px]:-left-14 top-0 w-12 h-12 max-[560px]:w-10 max-[560px]:h-10 rounded-full flex items-center justify-center border border-[var(--ln-strong)] overflow-hidden shrink-0"
              style={{
                backgroundColor: 'var(--card)',
                boxShadow: 'var(--cs)',
              }}
            >
              {item.logo ? (
                <img
                  src={item.logo}
                  alt={`${item.company} logo`}
                  className="w-full h-full object-contain rounded-full"
                />
              ) : (
                <span className="text-[15px] font-medium text-[var(--ink)]">
                  {item.monogram}
                </span>
              )}
            </div>

            <article className="pb-2">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[22px] max-[560px]:text-[19px] leading-[28px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                    {item.company}
                  </h3>
                  <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[12px] font-medium bg-[var(--soft)] text-[var(--t2)] border border-[var(--ln)]">
                    {item.employmentType}
                  </span>
                </div>
                <span className="text-[14.5px] text-[var(--t2)] shrink-0">
                  {item.role}
                </span>
              </div>

              <p className="mt-1 text-[14px] text-[var(--t3)] tabular-nums">
                {item.period} · {item.location}
              </p>

              <p className="mt-3.5 text-[16px] leading-[26px] text-[var(--t1)]">
                {item.summary}
              </p>

              <ul className="mt-3 space-y-2 text-[15px] leading-[24px] text-[var(--t2)]">
                {item.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex gap-2.5">
                    <span
                      className="mt-[10px] w-1 h-1 rounded-full bg-[var(--t3)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[12.5px] leading-[20px] bg-[var(--soft)] text-[var(--t1)] border border-[var(--ln)]"
                  >
                    {tag}
                  </span>
                ))}
                {item.website && (
                  <a
                    href={item.website}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-1 inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--ink)] hover:underline underline-offset-4"
                  >
                    <span>Website</span>
                    <ExternalLink size={12.5} aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
