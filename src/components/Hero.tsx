import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { Link } from 'react-router-dom'
import { HERO, PROFILE } from '../data/portfolio'
import { GithubIcon, LinkedinIcon, MailIcon } from './BrandIcons'
import { HeroOrbit } from './HeroOrbit'

export function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative min-h-[100svh] max-[760px]:min-h-[82svh] flex flex-col justify-center items-center overflow-hidden pt-24 pb-16 max-[760px]:pt-24 max-[760px]:pb-12"
    >
      {/* Subtle monochrome ambient dot field */}
      <div className="hero-field" aria-hidden="true" />

      {/* Continuous clockwise circular orbital ring with scroll-velocity speed boost */}
      <HeroOrbit />

      {/* Soft halo backing ensures headline contrast stays effortless over orbiting items */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(780px,94vw)] h-[min(480px,72vh)] max-[639px]:h-[min(560px,80vh)] rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at center, var(--bg) 42%, color-mix(in srgb, var(--bg) 86%, transparent) 66%, transparent 100%)',
          zIndex: 5,
        }}
        aria-hidden="true"
      />

      {/* Centered Editorial Copy */}
      <div className="site-container relative z-10 text-center max-w-[720px]">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="hero-headline font-editorial text-[clamp(48px,7.2vw,80px)] leading-[1.03] tracking-[-0.025em] text-[var(--ink)] mx-auto"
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
          className="mt-5 text-[18px] max-[760px]:text-[16px] leading-[28px] max-[760px]:leading-[25px] text-[var(--t2)] max-w-[520px] mx-auto"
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
          <Link to="/projects" className="btn-primary group">
            <span>{HERO.primaryCta}</span>
            <ArrowRight
              size={16}
              strokeWidth={1.9}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
          <Link to="/about" className="btn-secondary">
            <span>{HERO.secondaryCta}</span>
          </Link>
        </motion.div>

        {/* Socials + Resume Row */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 flex flex-wrap items-center justify-center gap-2.5"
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
