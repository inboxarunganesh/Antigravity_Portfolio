import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { TOOLKIT_ITEMS } from '../data/portfolio'
import { Reveal } from './Reveal'
import { ToolIcon } from './ToolIcons'

export function ToolkitMarquee() {
  // Duplicating the list creates a seamless -50% infinite loop with zero jump
  const looped = [...TOOLKIT_ITEMS, ...TOOLKIT_ITEMS]

  return (
    <section
      id="toolkit"
      aria-labelledby="toolkit-heading"
      className="section-pad border-t border-[var(--ln)]"
    >
      <div className="site-container text-center">
        <Reveal>
          <p className="eyebrow">Toolkit</p>
          <h2 id="toolkit-heading" className="mt-2 h2-section">
            Tools I use
          </h2>
          <p className="mt-2.5 text-[16px] leading-[26px] text-[var(--t2)] max-w-[460px] mx-auto">
            Platforms, editors, and AI-assisted workflows that power my day-to-day development.
          </p>
        </Reveal>
      </div>

      {/* Endless monochrome horizontal marquee matching reference rhythm */}
      <div className="mt-12 marquee-mask" aria-label="Development tools marquee">
        <div className="marquee-track py-3 items-center">
          {looped.map((tool, idx) => (
            <div
              key={`${tool.id}-${idx}`}
              className="group inline-flex items-center gap-3 pr-14 max-[760px]:pr-10 text-[var(--t3)] hover:text-[var(--ink)] transition-colors duration-250 whitespace-nowrap select-none cursor-default"
              aria-hidden={idx >= TOOLKIT_ITEMS.length}
            >
              <span className="inline-flex items-center justify-center transition-transform duration-250 group-hover:scale-110">
                <ToolIcon id={tool.id} size={22} />
              </span>
              <span className="text-[19px] max-[760px]:text-[16.5px] font-medium tracking-[-0.02em]">
                {tool.shortName}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 text-center">
        <Link
          to="/about#toolkit"
          className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[var(--t2)] hover:text-[var(--ink)] transition-colors group"
        >
          <span>Explore my toolkit</span>
          <ArrowRight
            size={15}
            strokeWidth={1.85}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  )
}
