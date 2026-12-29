import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  MapPin,
} from 'lucide-react'
import { useState } from 'react'
import { GithubIcon, LinkedinIcon, MailIcon } from '../components/BrandIcons'
import { PageMeta } from '../components/PageMeta'
import { Reveal } from '../components/Reveal'
import { PROFILE } from '../data/portfolio'

interface ContactPageProps {
  onNotify: (message: string) => void
}

export function ContactPage({ onNotify }: ContactPageProps) {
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
    <>
      <PageMeta
        title="Contact — Arun Ganesh"
        description="Get in touch with Arun Ganesh regarding full-time software developer roles, frontend work, or collaborations."
      />

      <section className="pt-32 max-[760px]:pt-24 pb-16">
        <div className="site-container max-w-[920px]">
          <Reveal>
            <h1 className="font-editorial text-[clamp(54px,7vw,82px)] leading-[1] tracking-[-0.02em] text-[var(--ink)]">
              Say hello
            </h1>
            <p className="mt-4 text-[18px] max-[760px]:text-[16px] leading-[28px] text-[var(--t2)] max-w-[560px]">
              I’m actively looking for full-time software and frontend developer roles in {PROFILE.city} or remote. The quickest way to reach me is email.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] gap-6 items-start">
            {/* Direct Contact Cards */}
            <Reveal className="space-y-3">
              <div className="surface-card p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-11 h-11 rounded-full bg-[var(--soft)] border border-[var(--ln)] flex items-center justify-center shrink-0 text-[var(--ink)]">
                    <MailIcon size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12.5px] text-[var(--t3)]">Email</p>
                    <p className="text-[16px] font-medium text-[var(--ink)] truncate">
                      {PROFILE.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="btn-secondary h-9 px-3.5 text-[13.5px] shrink-0"
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="surface-card p-5 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-11 h-11 rounded-full bg-[var(--soft)] border border-[var(--ln)] flex items-center justify-center shrink-0 text-[var(--ink)]">
                    <LinkedinIcon size={18} />
                  </span>
                  <div>
                    <p className="text-[12.5px] text-[var(--t3)]">LinkedIn</p>
                    <p className="text-[16px] font-medium text-[var(--ink)]">
                      Connect with Arun Ganesh
                    </p>
                  </div>
                </div>
                <ExternalLink
                  size={16}
                  className="text-[var(--t3)] group-hover:text-[var(--ink)] transition-colors"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="surface-card p-5 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-11 h-11 rounded-full bg-[var(--soft)] border border-[var(--ln)] flex items-center justify-center shrink-0 text-[var(--ink)]">
                    <GithubIcon size={18} />
                  </span>
                  <div>
                    <p className="text-[12.5px] text-[var(--t3)]">GitHub</p>
                    <p className="text-[16px] font-medium text-[var(--ink)]">
                      github.com/inboxarunganesh
                    </p>
                  </div>
                </div>
                <ExternalLink
                  size={16}
                  className="text-[var(--t3)] group-hover:text-[var(--ink)] transition-colors"
                  aria-hidden="true"
                />
              </a>
            </Reveal>

            {/* Availability Dark Panel */}
            <Reveal delay={0.08}>
              <div className="dot-panel rounded-[16px] border border-white/10 p-7">
                <div className="inline-flex items-center gap-2 text-[13px] text-[var(--pan-muted)]">
                  <MapPin size={14} aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </div>
                <h2 className="mt-3 text-[24px] leading-[30px] font-medium tracking-[-0.02em] text-white">
                  {PROFILE.availability}
                </h2>
                <p className="mt-2.5 text-[14.5px] leading-[23px] text-[var(--pan-muted)]">
                  Happy to share more details about my projects, background, or code samples.
                </p>

                <div className="mt-6 flex flex-col gap-2.5">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="btn-pan-light w-full group"
                  >
                    <span>Send an email</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href={PROFILE.resumePath}
                    download={PROFILE.resumeFilename}
                    className="btn-pan-ghost w-full"
                  >
                    <Download size={15} aria-hidden="true" />
                    <span>Download resume</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
