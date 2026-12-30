import { Download, ExternalLink, FileText } from 'lucide-react'
import { useEffect, useState } from 'react'
import { GithubIcon, LinkedinIcon, MailIcon } from '../components/BrandIcons'
import { ContactSection } from '../components/ContactSection'
import { ExperienceTimeline } from '../components/ExperienceTimeline'
import { GitHubCity } from '../components/GitHubCity'
import { PageMeta } from '../components/PageMeta'
import { Reveal } from '../components/Reveal'
import { ToolIcon } from '../components/ToolIcons'
import {
  ABOUT_PAGE,
  EDUCATION,
  PROFILE,
  TOOLKIT_ITEMS,
} from '../data/portfolio'

interface AboutPageProps {
  onNotify: (message: string) => void
}

const TOC_ITEMS = [
  { id: 'journey', label: 'Journey' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'toolkit', label: 'Toolkit' },
  { id: 'github', label: 'GitHub' },
  { id: 'objectives', label: 'Objectives' },
] as const

export function AboutPage({ onNotify }: AboutPageProps) {
  const [activeToc, setActiveToc] = useState<string>('journey')

  useEffect(() => {
    const onScroll = () => {
      const marker = window.scrollY + Math.min(window.innerHeight * 0.34, 280)
      let current: string = TOC_ITEMS[0].id
      for (const item of TOC_ITEMS) {
        const el = document.getElementById(item.id)
        if (el && el.offsetTop <= marker) current = item.id
      }
      setActiveToc(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <>
      <PageMeta
        title="Arun Ganesh - Sofware Developer"
        description="Background, engineering journey, experience timeline, education, and development toolkit of Arun Ganesh."
      />

      {/* Top 2-column About hero matching reference screenshot */}
      <section className="pt-32 max-[760px]:pt-24 pb-16">
        <div className="site-container">
          <div className="grid grid-cols-1 min-[900px]:grid-cols-[minmax(0,1fr)_320px] gap-12 items-center">
            <Reveal>
              <h1 className="font-editorial text-[clamp(54px,7vw,80px)] leading-[1] tracking-[-0.02em] text-[var(--ink)]">
                {ABOUT_PAGE.title}
              </h1>

              <div className="mt-6 space-y-4 text-[17px] leading-[29px] text-[var(--t1)] max-w-[580px]">
                {ABOUT_PAGE.intro.map((item, idx) => (
                  <p key={idx}>
                    {item.before}
                    <mark className="prose-mark">{item.mark}</mark>
                    {item.after}
                  </p>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="w-10 h-10 rounded-[10px] border border-[var(--ln)] bg-[var(--soft)] hover:bg-[var(--soft-hover)] flex items-center justify-center text-[var(--ink)] transition-colors"
                  aria-label="Email"
                  title="Email"
                >
                  <MailIcon size={17} />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-[10px] border border-[var(--ln)] bg-[var(--soft)] hover:bg-[var(--soft-hover)] flex items-center justify-center text-[var(--ink)] transition-colors"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <LinkedinIcon size={17} />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-[10px] border border-[var(--ln)] bg-[var(--soft)] hover:bg-[var(--soft-hover)] flex items-center justify-center text-[var(--ink)] transition-colors"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <GithubIcon size={17} />
                </a>
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFilename}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] border border-[var(--ln)] bg-[var(--soft)] hover:bg-[var(--soft-hover)] text-[14px] font-medium text-[var(--ink)] transition-colors ml-1"
                >
                  <Download size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>Resume</span>
                </a>
              </div>
            </Reveal>

            {/* Tilted framed portrait matching reference /about */}
            <Reveal media delay={0.1} className="flex justify-center min-[900px]:justify-end">
              <figure
                className="portrait-tilt relative w-full max-w-[300px] aspect-[4/5] rounded-[14px] p-2 border border-[var(--ln)]"
                style={{
                  backgroundColor: 'var(--card)',
                  boxShadow: 'var(--sh)',
                }}
              >
                <div className="relative w-full h-full rounded-[9px] overflow-hidden">
                  <img
                    src={PROFILE.portraitPath}
                    alt={PROFILE.portraitAlt}
                    className="w-full h-full object-cover object-top"
                  />
                  <figcaption
                    className="absolute inset-x-2.5 bottom-2.5 rounded-[8px] px-3 py-2 flex items-center justify-between text-[13px] leading-none backdrop-blur-md border border-white/15"
                    style={{
                      backgroundColor: 'rgba(17, 17, 17, 0.72)',
                      color: '#f5f5f5',
                    }}
                  >
                    <span className="font-medium">{PROFILE.name}</span>
                    <span className="text-white/75">{PROFILE.city}</span>
                  </figcaption>
                </div>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Hairline divider + Sticky TOC + Long-form sections */}
      <div className="site-container border-t border-[var(--ln)] pt-14 pb-10">
        <div className="grid grid-cols-1 min-[1001px]:grid-cols-[200px_minmax(0,1fr)] gap-12 items-start">
          {/* Sticky left TOC matching reference active indicator bar */}
          <aside className="hidden min-[1001px]:block sticky top-28" aria-label="On this page">
            <p className="text-[13px] font-medium text-[var(--t3)] mb-3">
              On this page
            </p>
            <nav className="flex flex-col text-[14.5px] border-l border-[var(--ln)]">
              {TOC_ITEMS.map((item) => {
                const isActive = activeToc === item.id
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`-ml-px pl-3.5 py-1.5 border-l-[2px] transition-colors ${
                      isActive
                        ? 'border-[var(--ink)] text-[var(--ink)] font-medium'
                        : 'border-transparent text-[var(--t2)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {item.label}
                  </a>
                )
              })}
            </nav>
          </aside>

          {/* Right long-form content */}
          <div className="space-y-20 max-w-[780px]">
            {/* Journey & Interests */}
            <section id="journey" aria-labelledby="about-journey-heading">
              <Reveal>
                <p className="eyebrow">Journey</p>
                <h2 id="about-journey-heading" className="mt-2 h2-section">
                  How I got into building software
                </h2>
                <div className="mt-6 space-y-6">
                  {ABOUT_PAGE.journey.map((block) => (
                    <div key={block.heading}>
                      <h3 className="text-[19px] leading-[26px] font-medium text-[var(--ink)]">
                        {block.heading}
                      </h3>
                      <p className="mt-2 text-[16px] leading-[27px] text-[var(--t1)]">
                        {block.body}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {ABOUT_PAGE.interests.map((interest) => (
                    <div
                      key={interest.title}
                      className="rounded-[12px] border border-[var(--ln)] p-5"
                      style={{ backgroundColor: 'var(--card)' }}
                    >
                      <h3 className="text-[16px] font-medium text-[var(--ink)]">
                        {interest.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-[22.5px] text-[var(--t2)]">
                        {interest.description}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </section>

            {/* Experience Timeline */}
            <section id="experience" aria-labelledby="about-experience-heading">
              <Reveal className="mb-10">
                <p className="eyebrow">Experience</p>
                <h2 id="about-experience-heading" className="mt-2 h2-section">
                  Where I’ve worked
                </h2>
              </Reveal>
              <ExperienceTimeline />
            </section>

            {/* Education Table matching reference */}
            <section id="education" aria-labelledby="about-education-heading">
              <Reveal>
                <p className="eyebrow">Education</p>
                <h2 id="about-education-heading" className="mt-2 h2-section">
                  Where I studied
                </h2>

                <div className="mt-8 divide-y divide-[var(--ln)] border-y border-[var(--ln)]">
                  {EDUCATION.map((item) => (
                    <div
                      key={item.degree}
                      className="py-5 grid grid-cols-1 sm:grid-cols-[180px_minmax(0,1fr)_auto] gap-1.5 sm:gap-6 items-baseline"
                    >
                      <span className="text-[14.5px] font-medium text-[var(--t2)]">
                        {item.year === '2017' ? 'Degree' : 'Diploma'}
                      </span>
                      <div>
                        <p className="text-[16.5px] font-medium text-[var(--ink)]">
                          {item.degree}
                        </p>
                        <p className="text-[14.5px] text-[var(--t2)] mt-0.5">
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
            </section>

            {/* 2-Column Detailed Toolkit list matching reference screenshot */}
            <section id="toolkit" aria-labelledby="about-toolkit-heading">
              <Reveal>
                <p className="eyebrow">Toolkit</p>
                <h2 id="about-toolkit-heading" className="mt-2 h2-section">
                  Tools I use
                </h2>
                <p className="mt-2.5 text-[15.5px] leading-[25px] text-[var(--t2)]">
                  The editors, platforms, and AI-assisted tools in my development workflow.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 divide-y divide-[var(--ln)] sm:divide-y-0">
                  {TOOLKIT_ITEMS.map((tool) => (
                    <div
                      key={tool.id}
                      className="py-4 sm:border-b sm:border-[var(--ln)] flex items-start gap-3.5"
                    >
                      <span className="w-10 h-10 rounded-[10px] border border-[var(--ln)] bg-[var(--soft)] flex items-center justify-center text-[var(--ink)] shrink-0 mt-0.5">
                        <ToolIcon id={tool.id} size={19} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-[15.5px] leading-[22px] font-medium text-[var(--ink)]">
                          {tool.name}
                        </h3>
                        <p className="text-[14px] leading-[20px] text-[var(--t2)] mt-0.5">
                          {tool.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </section>

            {/* Interactive 3D Isometric GitHub City matching reference screenshot */}
            <GitHubCity />

            {/* Career Objectives */}
            <section id="objectives" aria-labelledby="about-objectives-heading">
              <Reveal>
                <p className="eyebrow">Career objective</p>
                <h2 id="about-objectives-heading" className="mt-2 h2-section">
                  What I’m looking for next
                </h2>
                <p className="mt-4 text-[16.5px] leading-[28px] text-[var(--t1)]">
                  {ABOUT_PAGE.objective}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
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
            </section>
          </div>
        </div>
      </div>

      <ContactSection onNotify={onNotify} compact />
    </>
  )
}
