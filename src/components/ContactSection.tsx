import { ArrowRight, Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PROFILE } from '../data/portfolio'
import { Reveal } from './Reveal'

interface ContactSectionProps {
  onNotify: (message: string) => void
  compact?: boolean
}

export function ContactSection({ onNotify, compact = false }: ContactSectionProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      onNotify('Email copied to clipboard')
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  if (compact) {
    return (
      <section aria-label="Contact prompt" className="pt-6 pb-8">
        <div className="site-container">
          <div className="pt-8 border-t border-[var(--ln)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-[24px] leading-[30px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                Want to talk?
              </h2>
              <p className="text-[15px] text-[var(--t2)] mt-1">
                {PROFILE.availability} · {PROFILE.location}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link to="/projects" className="btn-secondary h-10 px-4 text-[14px]">
                See my projects
              </Link>
              <a href={`mailto:${PROFILE.email}`} className="btn-primary h-10 px-4 text-[14px]">
                Email me
              </a>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="pt-8 pb-8"
    >
      <div className="site-container">
        <Reveal media>
          <div className="dot-panel rounded-[16px] border border-white/10 px-6 py-20 max-[760px]:py-14 text-center">
            <p className="text-[15px] text-[var(--pan-muted)]">Contact</p>
            <h2
              id="contact-heading"
              className="mt-2 font-editorial text-[clamp(44px,6vw,64px)] leading-[1.04] tracking-[-0.02em] text-white"
            >
              Let’s talk
            </h2>
            <p className="mt-4 text-[17px] max-[760px]:text-[15.5px] leading-[27px] text-[var(--pan-muted)] max-w-[490px] mx-auto">
              Open to full-time software and frontend developer roles in {PROFILE.city} or remote.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="btn-pan-light group"
              >
                <span>Email me</span>
                <ArrowRight
                  size={15.5}
                  strokeWidth={1.9}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="btn-pan-ghost"
              >
                {copied ? (
                  <Check size={15} strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Copy size={15} strokeWidth={1.8} aria-hidden="true" />
                )}
                <span>{copied ? 'Copied' : PROFILE.email}</span>
              </button>
              <Link to="/contact" className="btn-pan-ghost">
                <span>Contact page</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
