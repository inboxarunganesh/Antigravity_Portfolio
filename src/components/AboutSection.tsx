import { Check, Copy, Download, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { ABOUT, PROFILE } from '../data/portfolio'
import { GithubIcon, LinkedinIcon, MailIcon } from './BrandIcons'
import { Reveal } from './Reveal'

interface AboutSectionProps {
  onNotify: (message: string) => void
}

export function AboutSection({ onNotify }: AboutSectionProps) {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      onNotify('Email copied to clipboard')
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-pad border-t border-[var(--ln)]"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 min-[761px]:grid-cols-[minmax(0,1fr)_272px] min-[1001px]:grid-cols-[minmax(0,1fr)_294px_minmax(0,1fr)] gap-10 min-[1001px]:gap-12 items-center">
          {/* Left: Editorial Bio */}
          <Reveal className="order-1">
            <p className="eyebrow">{ABOUT.eyebrow}</p>
            <h2
              id="about-heading"
              className="mt-2 text-[34px] min-[1001px]:text-[38px] leading-[1.18] font-medium tracking-[-0.025em] text-[var(--ink)]"
            >
              {ABOUT.heading}
            </h2>

            <div className="mt-5 space-y-4 text-[16.5px] leading-[27.5px] text-[var(--t1)]">
              {ABOUT.paragraphs.map((p, idx) => (
                <p key={idx}>
                  {p.before}
                  <mark className="prose-mark">{p.mark1}</mark>
                  {p.middle}
                  <mark className="prose-mark">{p.mark2}</mark>
                  {p.after}
                </p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="btn-secondary"
              >
                <Download size={15} strokeWidth={1.8} aria-hidden="true" />
                <span>Download resume</span>
              </a>
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-2 text-[14.5px] font-medium text-[var(--t2)] hover:text-[var(--ink)] transition-colors"
              >
                <span>View PDF</span>
                <ExternalLink size={13.5} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          {/* Center: Monochrome Studio Portrait Card */}
          <Reveal media delay={0.1} className="order-2 flex justify-center">
            <figure
              className="relative w-full max-w-[294px] aspect-[4/5] rounded-[14px] overflow-hidden border border-[var(--ln)]"
              style={{
                background: 'linear-gradient(180deg, var(--por-a), var(--por-b))',
                boxShadow: 'var(--sh)',
              }}
            >
              <img
                src={PROFILE.portraitPath}
                alt={PROFILE.portraitAlt}
                className="w-full h-full object-cover object-top"
              />
              <figcaption
                className="absolute inset-x-3 bottom-3 rounded-[9px] px-3.5 py-2.5 flex items-center justify-between text-[13.5px] leading-none backdrop-blur-md border border-white/15"
                style={{
                  backgroundColor: 'rgba(17, 17, 17, 0.72)',
                  color: '#f5f5f5',
                }}
              >
                <span className="font-medium">{PROFILE.name}</span>
                <span className="text-white/70">{PROFILE.city}</span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Right: Quick Contact Chip Pills */}
          <Reveal
            delay={0.18}
            className="order-3 min-[761px]:col-span-2 min-[1001px]:col-span-1"
          >
            <p className="eyebrow">Contact</p>
            <h3 className="mt-2 text-[28px] leading-[1.2] font-medium tracking-[-0.02em] text-[var(--ink)]">
              Say hello
            </h3>
            <p className="mt-2 text-[15px] leading-[24px] text-[var(--t2)]">
              {PROFILE.availability} · {PROFILE.location}
            </p>

            <div className="mt-5 flex flex-col min-[761px]:flex-row min-[1001px]:flex-col gap-2.5 flex-wrap">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group w-full min-[761px]:w-auto min-[1001px]:w-full inline-flex items-center justify-between gap-3 rounded-full pl-2 pr-4 py-2 bg-[var(--soft)] hover:bg-[var(--soft-hover)] border border-[var(--ln)] hover:border-[var(--ln-strong)] text-left transition-all duration-200 cursor-pointer"
                aria-label="Copy email address"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-full bg-[var(--card)] border border-[var(--ln)] flex items-center justify-center shrink-0 text-[var(--ink)]">
                    <MailIcon size={16} />
                  </span>
                  <span className="text-[14.5px] font-medium text-[var(--ink)] truncate">
                    {PROFILE.email}
                  </span>
                </span>
                <span className="text-[var(--t3)] group-hover:text-[var(--ink)] shrink-0 transition-colors">
                  {copied ? <Check size={15} /> : <Copy size={14.5} />}
                </span>
              </button>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group w-full min-[761px]:w-auto min-[1001px]:w-full inline-flex items-center justify-between gap-3 rounded-full pl-2 pr-4 py-2 bg-[var(--soft)] hover:bg-[var(--soft-hover)] border border-[var(--ln)] hover:border-[var(--ln-strong)] transition-all duration-200"
              >
                <span className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-[var(--card)] border border-[var(--ln)] flex items-center justify-center shrink-0 text-[var(--ink)]">
                    <LinkedinIcon size={16} />
                  </span>
                  <span className="text-[14.5px] font-medium text-[var(--ink)]">
                    LinkedIn
                  </span>
                </span>
                <ExternalLink
                  size={14}
                  className="text-[var(--t3)] group-hover:text-[var(--ink)] transition-colors"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="group w-full min-[761px]:w-auto min-[1001px]:w-full inline-flex items-center justify-between gap-3 rounded-full pl-2 pr-4 py-2 bg-[var(--soft)] hover:bg-[var(--soft-hover)] border border-[var(--ln)] hover:border-[var(--ln-strong)] transition-all duration-200"
              >
                <span className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-[var(--card)] border border-[var(--ln)] flex items-center justify-center shrink-0 text-[var(--ink)]">
                    <GithubIcon size={16} />
                  </span>
                  <span className="text-[14.5px] font-medium text-[var(--ink)]">
                    GitHub
                  </span>
                </span>
                <ExternalLink
                  size={14}
                  className="text-[var(--t3)] group-hover:text-[var(--ink)] transition-colors"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
