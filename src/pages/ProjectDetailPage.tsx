import { ArrowLeft, ArrowRight, ArrowUpRight, Globe } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ContactSection } from '../components/ContactSection'
import { PageMeta } from '../components/PageMeta'
import { Reveal } from '../components/Reveal'
import { PROJECTS } from '../data/portfolio'
import { NotFoundPage } from './NotFoundPage'

interface ProjectDetailPageProps {
  onNotify: (message: string) => void
}

export function ProjectDetailPage({ onNotify }: ProjectDetailPageProps) {
  const { slug } = useParams<{ slug: string }>()
  const index = PROJECTS.findIndex((p) => p.slug === slug)
  const project = index >= 0 ? PROJECTS[index] : null

  if (!project) {
    return <NotFoundPage />
  }

  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length]
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length]

  return (
    <>
      <PageMeta
        title={`${project.title} — Projects | Arun Ganesh`}
        description={project.shortDescription}
      />

      <article className="pt-32 max-[760px]:pt-24 pb-16">
        <div className="site-container">
          {/* Breadcrumb */}
          <Reveal>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[14px] text-[var(--t2)]">
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 hover:text-[var(--ink)] transition-colors"
              >
                <ArrowLeft size={14.5} aria-hidden="true" />
                <span>Projects</span>
              </Link>
              <span className="text-[var(--t3)]" aria-hidden="true">
                /
              </span>
              <span className="text-[var(--ink)] font-medium truncate">
                {project.title}
              </span>
            </nav>

            {/* Title & Actions */}
            <div className="mt-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-[680px]">
                <div className="flex items-center gap-3 mb-3">
                  {project.logo ? (
                    <img
                      src={project.logo}
                      alt={`${project.title} logo`}
                      className="w-9 h-9 rounded-full object-contain border border-[var(--ln)] bg-white"
                    />
                  ) : (
                    <span
                      className="w-9 h-9 rounded-[9px] flex items-center justify-center text-[12px] font-semibold"
                      style={{
                        backgroundColor: 'var(--ink)',
                        color: 'var(--ink-fg)',
                      }}
                    >
                      {project.badgeMonogram}
                    </span>
                  )}
                  <span className="text-[14px] text-[var(--t2)]">
                    {project.category} · {project.role}
                  </span>
                </div>
                <h1 className="font-editorial text-[clamp(44px,6vw,70px)] leading-[1.02] tracking-[-0.02em] text-[var(--ink)]">
                  {project.title}
                </h1>
                <p className="mt-3 text-[18px] max-[760px]:text-[16px] leading-[28px] text-[var(--t2)]">
                  {project.tagline}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 shrink-0">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary h-10 px-4 text-[14px]"
                >
                  <span>Visit live site</span>
                  <ArrowUpRight size={15} strokeWidth={1.9} aria-hidden="true" />
                </a>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary h-10 px-4 text-[14px]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={14.5} strokeWidth={1.85} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </Reveal>

          {/* Hero Browser Frame Preview */}
          <Reveal media delay={0.08} className="mt-10">
            <div
              className="rounded-[14px] overflow-hidden border border-[var(--ln)]"
              style={{
                backgroundColor: 'var(--card)',
                boxShadow: 'var(--sh)',
              }}
            >
              <div className="h-9 px-3.5 flex items-center justify-between border-b border-[var(--ln)] bg-[var(--bg-subtle)]">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--ln-strong)]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--ln-strong)]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--ln-strong)]" />
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[var(--soft)] text-[12px] text-[var(--t2)] truncate">
                  <Globe size={11.5} aria-hidden="true" />
                  <span>{project.displayUrl}</span>
                </div>
                <span className="w-10 text-right text-[11px] text-[var(--t3)] max-[520px]:hidden">
                  Live
                </span>
              </div>
              <div className="max-h-[540px] overflow-hidden bg-[var(--soft)]">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </Reveal>

          {/* Case Study Breakdown + Sticky Details Rail */}
          <div className="mt-14 grid grid-cols-1 min-[960px]:grid-cols-[minmax(0,1fr)_280px] gap-12 items-start">
            <div className="space-y-10 max-w-[700px]">
              <Reveal>
                <h2 className="text-[24px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                  Project overview
                </h2>
                <p className="mt-3 text-[16.5px] leading-[28px] text-[var(--t1)]">
                  {project.overview}
                </p>
              </Reveal>

              <Reveal>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div
                    className="rounded-[12px] border border-[var(--ln)] p-5"
                    style={{ backgroundColor: 'var(--card)' }}
                  >
                    <h3 className="text-[15.5px] font-medium text-[var(--ink)]">
                      Objective
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[23px] text-[var(--t2)]">
                      {project.objective}
                    </p>
                  </div>
                  <div
                    className="rounded-[12px] border border-[var(--ln)] p-5"
                    style={{ backgroundColor: 'var(--card)' }}
                  >
                    <h3 className="text-[15.5px] font-medium text-[var(--ink)]">
                      Problem statement
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[23px] text-[var(--t2)]">
                      {project.problemStatement}
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <h2 className="text-[24px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                  My role &amp; contributions
                </h2>
                <ul className="mt-4 space-y-2.5 text-[15.5px] leading-[25px] text-[var(--t1)]">
                  {project.contributions.map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span
                        className="mt-[10px] w-1.5 h-1.5 rounded-full bg-[var(--ink)] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal>
                <h2 className="text-[24px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                  Key features
                </h2>
                <ul className="mt-4 space-y-2.5 text-[15.5px] leading-[25px] text-[var(--t1)]">
                  {project.keyFeatures.map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span
                        className="mt-[10px] w-1.5 h-1.5 rounded-full bg-[var(--t3)] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              {/* Multi-screenshot gallery when available */}
              {project.gallery.length > 1 && (
                <Reveal>
                  <h2 className="text-[24px] font-medium tracking-[-0.02em] text-[var(--ink)] mb-5">
                    Screenshots
                  </h2>
                  <div className="space-y-6">
                    {project.gallery.map((shot) => (
                      <figure key={shot.src} className="space-y-2">
                        <div className="rounded-[12px] overflow-hidden border border-[var(--ln)] bg-[var(--soft)]">
                          <img
                            src={shot.src}
                            alt={shot.alt}
                            className="w-full h-auto object-cover"
                          />
                        </div>
                        <figcaption className="text-[13.5px] text-[var(--t3)]">
                          {shot.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </Reveal>
              )}
            </div>

            {/* Sticky metadata sidebar */}
            <aside className="min-[960px]:sticky min-[960px]:top-28">
              <div
                className="rounded-[14px] border border-[var(--ln)] p-6 space-y-5"
                style={{ backgroundColor: 'var(--card)' }}
              >
                <div>
                  <p className="text-[12px] uppercase tracking-[0.06em] text-[var(--t3)]">
                    Role
                  </p>
                  <p className="mt-1 text-[15px] font-medium text-[var(--ink)]">
                    {project.role}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--ln)]">
                  <p className="text-[12px] uppercase tracking-[0.06em] text-[var(--t3)] mb-2.5">
                    Technologies
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[12.5px] font-medium bg-[var(--soft)] text-[var(--ink)] border border-[var(--ln)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--ln)]">
                  <p className="text-[12px] uppercase tracking-[0.06em] text-[var(--t3)] mb-2.5">
                    Tools
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tools.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[12.5px] bg-[var(--bg-subtle)] text-[var(--t2)] border border-[var(--ln)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--ln)]">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--ink)] hover:underline underline-offset-4"
                  >
                    <span>{project.displayUrl}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>
          </div>

          {/* Previous / Next project navigation */}
          <div className="mt-16 pt-8 border-t border-[var(--ln)] grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              to={`/projects/${prevProject.slug}`}
              className="group rounded-[12px] border border-[var(--ln)] p-5 hover:border-[var(--ln-strong)] transition-colors flex flex-col items-start"
              style={{ backgroundColor: 'var(--card)' }}
            >
              <span className="inline-flex items-center gap-1.5 text-[13px] text-[var(--t3)]">
                <ArrowLeft size={13.5} aria-hidden="true" />
                Previous project
              </span>
              <span className="mt-1 text-[17px] font-medium text-[var(--ink)] group-hover:underline underline-offset-4">
                {prevProject.title}
              </span>
            </Link>

            <Link
              to={`/projects/${nextProject.slug}`}
              className="group rounded-[12px] border border-[var(--ln)] p-5 hover:border-[var(--ln-strong)] transition-colors flex flex-col items-start sm:items-end text-left sm:text-right"
              style={{ backgroundColor: 'var(--card)' }}
            >
              <span className="inline-flex items-center gap-1.5 text-[13px] text-[var(--t3)]">
                Next project
                <ArrowRight size={13.5} aria-hidden="true" />
              </span>
              <span className="mt-1 text-[17px] font-medium text-[var(--ink)] group-hover:underline underline-offset-4">
                {nextProject.title}
              </span>
            </Link>
          </div>
        </div>
      </article>

      <ContactSection onNotify={onNotify} compact />
    </>
  )
}
