import { ArrowRight, Check, Copy, Download } from 'lucide-react'
import { useState } from 'react'
import { PROFILE } from '../data/portfolio'
import { Reveal } from './Reveal'

interface ContactSectionProps {
  onNotify: (message: string) => void
}

export function ContactSection({ onNotify }: ContactSectionProps) {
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

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="pt-8 pb-10"
    >
      <div className="site-container">
        <Reveal media>
          <div className="dot-panel rounded-[16px] border border-white/10 px-6 py-20 max-[760px]:py-14 text-center">
            <p className="text-[15px] text-[var(--pan-muted)]">Contact</p>
            <h2
              id="contact-heading"
              className="mt-2 font-editorial text-[clamp(44px,6vw,64px)] leading-[1.04] tracking-[-0.02em] text-white"
            >
              Let’s build something together
            </h2>
            <p className="mt-4 text-[17px] max-[760px]:text-[15.5px] leading-[27px] text-[var(--pan-muted)] max-w-[500px] mx-auto">
              I’m currently open to full-time software and frontend developer roles in {PROFILE.city} or remote. Feel free to reach out.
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

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="btn-pan-ghost"
              >
                <Download size={15} strokeWidth={1.8} aria-hidden="true" />
                <span>Resume</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
