import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { HERO, PROFILE } from '../data/portfolio'
import { GithubIcon, LinkedinIcon, MailIcon } from './BrandIcons'

export function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative min-h-[100svh] max-[760px]:min-h-[auto] flex flex-col justify-center items-center overflow-x-clip pt-28 pb-16 max-[760px]:pt-28 max-[760px]:pb-10"
    >
      {/* Subtle monochrome ambient dot field */}
      <div className="hero-field" aria-hidden="true" />

      {/* Subtle floating edge cards (desktop only — strictly real facts, no fake metrics) */}
      <div
        className="pointer-events-none select-none hidden xl:block absolute inset-0 max-w-[1320px] mx-auto"
        aria-hidden="true"
      >
        {/* Top-left mini preview of real Decimerix project */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 0.92, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-8 top-[24%] float-a"
        >
          <div
            className="w-[156px] rounded-[12px] p-2 border border-[var(--ln)]"
            style={{
              backgroundColor: 'var(--card)',
              boxShadow: 'var(--sh)',
            }}
          >
            <img
              src="/images/decimerix-hero.png"
              alt=""
              className="w-full h-[90px] object-cover object-top rounded-[7px]"
            />
            <div className="mt-2 px-0.5 flex items-center justify-between text-[12px] text-[var(--t2)]">
              <span className="font-medium text-[var(--ink)]">Decimerix</span>
              <span>Live</span>
            </div>
          </div>
        </motion.div>

        {/* Bottom-left minimal code tile */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 0.9, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-16 bottom-[21%] float-b"
        >
          <div
            className="rounded-[12px] px-4 py-3.5 text-[13px] leading-[20px] border border-[var(--ln)]"
            style={{
              backgroundColor: 'var(--pan)',
              color: 'var(--pan-text)',
              boxShadow: 'var(--sh)',
            }}
          >
            <div className="text-[11px] uppercase tracking-[0.06em] text-[var(--pan-muted)] mb-1">
              Core stack
            </div>
            <div className="font-medium">C · C++ · Java · JS</div>
          </div>
        </motion.div>

        {/* Top-right location tile */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 0.9, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="absolute right-14 top-[26%] float-b"
        >
          <div
            className="rounded-[12px] px-4 py-3.5 text-[13px] leading-[20px] border border-[var(--ln)]"
            style={{
              backgroundColor: 'var(--card)',
              boxShadow: 'var(--sh)',
            }}
          >
            <div className="text-[11px] uppercase tracking-[0.06em] text-[var(--t3)] mb-1">
              Based in
            </div>
            <div className="font-medium text-[var(--ink)]">{PROFILE.location}</div>
          </div>
        </motion.div>

        {/* Bottom-right availability tile */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 0.92, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="absolute right-10 bottom-[22%] float-a"
        >
          <div
            className="w-[152px] rounded-[12px] p-3.5 border border-[var(--ln)]"
            style={{
              backgroundColor: 'var(--card)',
              boxShadow: 'var(--sh)',
            }}
          >
            <div className="text-[11px] uppercase tracking-[0.06em] text-[var(--t3)] mb-1">
              Availability
            </div>
            <div className="text-[13px] leading-[19px] font-medium text-[var(--ink)]">
              Full-time developer roles
            </div>
          </div>
        </motion.div>
      </div>

      {/* Centered Editorial Copy */}
      <div className="site-container relative z-10 text-center max-w-[740px]">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="hero-headline font-editorial text-[clamp(50px,7.5vw,82px)] leading-[1.02] tracking-[-0.025em] text-[var(--ink)] mx-auto"
        >
          {HERO.headlineLines.map((line, lineIdx) => (
            <span key={lineIdx} className="block">
              {line.map((word, wIdx) => (
                <span
                  key={`${lineIdx}-${wIdx}`}
                  className="hero-word mr-[0.2em] last:mr-0"
                >
                  {word}
                </span>
              ))}
            </span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 text-[18px] max-[760px]:text-[16.5px] leading-[29px] max-[760px]:leading-[26px] text-[var(--t2)] max-w-[540px] mx-auto"
        >
          {HERO.subtitle}
        </motion.p>

        {/* Primary & Secondary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a href="#projects" className="btn-primary group">
            <span>{HERO.primaryCta}</span>
            <ArrowRight
              size={16}
              strokeWidth={1.9}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
          <a href="#contact" className="btn-secondary">
            <span>{HERO.secondaryCta}</span>
          </a>
        </motion.div>

        {/* Subtle Social + Resume Row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
        >
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="icon-circle"
            aria-label="GitHub profile"
            title="GitHub"
          >
            <GithubIcon size={17} />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="icon-circle"
            aria-label="LinkedIn profile"
            title="LinkedIn"
          >
            <LinkedinIcon size={17} />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="icon-circle"
            aria-label="Email Arun Ganesh"
            title="Email"
          >
            <MailIcon size={17} />
          </a>
          <span
            className="mx-1 h-5 w-px bg-[var(--ln)] max-[440px]:hidden"
            aria-hidden="true"
          />
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            className="inline-flex items-center gap-2 h-[42px] px-4 rounded-full text-[14.5px] font-medium text-[var(--t1)] hover:text-[var(--ink)] bg-[var(--soft)] hover:bg-[var(--soft-hover)] border border-[var(--ln)] transition-all duration-200 hover:-translate-y-0.5"
          >
            <Download size={15} strokeWidth={1.8} aria-hidden="true" />
            <span>Resume</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
