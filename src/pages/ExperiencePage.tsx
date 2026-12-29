import { Download, ExternalLink, FileText } from 'lucide-react'
import { ContactSection } from '../components/ContactSection'
import { ExperienceTimeline } from '../components/ExperienceTimeline'
import { PageMeta } from '../components/PageMeta'
import { Reveal } from '../components/Reveal'
import { EDUCATION, PROFILE } from '../data/portfolio'

interface ExperiencePageProps {
  onNotify: (message: string) => void
}

export function ExperiencePage({ onNotify }: ExperiencePageProps) {
  return (
    <>
      <PageMeta
        title="Experience — Arun Ganesh"
        description="Web development internship, remote consulting with 2winclouds, and freelance client project delivery."
      />

      <section className="pt-32 max-[760px]:pt-24 pb-16">
        <div className="site-container max-w-[880px]">
          <Reveal>
            <h1 className="font-editorial text-[clamp(52px,7vw,80px)] leading-[1] tracking-[-0.02em] text-[var(--ink)]">
              Experience
            </h1>
            <p className="mt-4 text-[18px] max-[760px]:text-[16px] leading-[28px] text-[var(--t2)] max-w-[620px]">
              Internship, remote consulting, and independent client work. Note: freelance and consulting engagements are project-based work, not full-time employment.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="btn-primary h-10 px-4 text-[14px]"
              >
                <Download size={15} strokeWidth={1.8} aria-hidden="true" />
                <span>Download resume</span>
              </a>
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary h-10 px-4 text-[14px]"
              >
                <FileText size={15} strokeWidth={1.8} aria-hidden="true" />
                <span>View PDF</span>
                <ExternalLink size={13.5} aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <div className="mt-14 pt-12 border-t border-[var(--ln)]">
            <ExperienceTimeline />
          </div>

          <Reveal className="mt-20 pt-12 border-t border-[var(--ln)]">
            <p className="eyebrow">Education</p>
            <h2 className="mt-2 h2-section">Academic background</h2>
            <div className="mt-6 divide-y divide-[var(--ln)] border-y border-[var(--ln)]">
              {EDUCATION.map((item) => (
                <div
                  key={item.degree}
                  className="py-5 grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto] gap-1.5 sm:gap-6 items-baseline"
                >
                  <div>
                    <h3 className="text-[17px] font-medium text-[var(--ink)]">
                      {item.degree}
                    </h3>
                    <p className="text-[15px] text-[var(--t2)] mt-0.5">
                      {item.institution}
                    </p>
                  </div>
                  <span className="text-[14px] text-[var(--t3)] tabular-nums">
                    {item.year}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <ContactSection onNotify={onNotify} compact />
    </>
  )
}
