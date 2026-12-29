import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ContactSection } from '../components/ContactSection'
import { PageMeta } from '../components/PageMeta'
import { Reveal } from '../components/Reveal'
import { PROJECTS } from '../data/portfolio'

interface ProjectsPageProps {
  onNotify: (message: string) => void
}

export function ProjectsPage({ onNotify }: ProjectsPageProps) {
  return (
    <>
      <PageMeta
        title="Projects — Arun Ganesh"
        description="Selected web development projects built and maintained by Arun Ganesh, including Decimerix Finalutions, 2winclouds, and Sri Sumangali Events."
      />

      <section className="pt-32 max-[760px]:pt-24 pb-16">
        <div className="site-container">
          <Reveal className="max-w-[680px]">
            <h1 className="font-editorial text-[clamp(52px,7vw,82px)] leading-[1] tracking-[-0.02em] text-[var(--ink)]">
              Projects
            </h1>
            <p className="mt-4 text-[18px] max-[760px]:text-[16px] leading-[28px] text-[var(--t2)]">
              Client and organization websites I’ve built and contributed to—with full breakdowns for each project.
            </p>
          </Reveal>

          {/* Alternating 2-column showcase blocks matching reference /projects */}
          <div className="mt-16 max-[760px]:mt-12 space-y-24 max-[760px]:space-y-16">
            {PROJECTS.map((project, idx) => {
              const reversed = idx % 2 === 1
              return (
                <Reveal key={project.id} delay={0.04}>
                  <article className="grid grid-cols-1 min-[900px]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-10 min-[900px]:gap-14 items-center">
                    {/* Screenshot Block */}
                    <Link
                      to={`/projects/${project.slug}`}
                      className={`group block rounded-[14px] overflow-hidden border border-[var(--ln)] ${
                        reversed ? 'min-[900px]:order-2' : ''
                      }`}
                      style={{
                        backgroundColor: 'var(--card)',
                        boxShadow: 'var(--cs)',
                      }}
                    >
                      <div className="aspect-[16/10] overflow-hidden bg-[var(--soft)]">
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    </Link>

                    {/* Narrative & Pill Links Block */}
                    <div className={reversed ? 'min-[900px]:order-1' : ''}>
                      <div className="flex items-center gap-3">
                        {project.logo ? (
                          <img
                            src={project.logo}
                            alt={`${project.title} logo`}
                            className="w-9 h-9 rounded-full object-contain border border-[var(--ln)] bg-white shrink-0"
                          />
                        ) : (
                          <span
                            className="w-9 h-9 rounded-[9px] flex items-center justify-center text-[12px] font-semibold tracking-tight shrink-0"
                            style={{
                              backgroundColor: 'var(--ink)',
                              color: 'var(--ink-fg)',
                            }}
                          >
                            {project.badgeMonogram}
                          </span>
                        )}
                        <h2 className="text-[28px] leading-[34px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                          {project.title}
                        </h2>
                      </div>

                      <p className="mt-3 text-[16px] leading-[25px] text-[var(--t2)]">
                        {project.tagline}
                      </p>

                      <div className="mt-5">
                        <p className="text-[13.5px] font-medium text-[var(--ink)]">
                          Overview
                        </p>
                        <p className="mt-1 text-[15.5px] leading-[25px] text-[var(--t1)]">
                          {project.shortDescription}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[12.5px] font-medium bg-[var(--soft)] text-[var(--t1)] border border-[var(--ln)]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Pill actions matching reference /projects */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="btn-primary h-10 px-4 text-[14px] group"
                        >
                          <span>View project</span>
                          <ArrowRight
                            size={14.5}
                            strokeWidth={1.9}
                            className="transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-secondary h-10 px-4 text-[14px]"
                        >
                          <span>Live site</span>
                          <ArrowUpRight size={14} strokeWidth={1.85} aria-hidden="true" />
                        </a>
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-secondary h-10 px-4 text-[14px]"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight size={14} strokeWidth={1.85} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>

          {/* Upcoming personal projects note */}
          <Reveal className="mt-20">
            <div className="rounded-[14px] border border-dashed border-[var(--ln-strong)] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[14.5px] text-[var(--t2)]">
              <span>
                Additional personal frontend and full-stack projects are in progress and will be added here as they ship.
              </span>
              <a
                href="https://github.com/inboxarunganesh"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--ink)] hover:underline underline-offset-4 shrink-0"
              >
                <span>GitHub</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <ContactSection onNotify={onNotify} />
    </>
  )
}
