import { FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { NAV_ITEMS, PROFILE } from '../data/portfolio'
import { GithubIcon, LinkedinIcon, MailIcon } from './BrandIcons'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="pb-10 max-[760px]:pb-28 pt-4">
      <div className="site-container">
        <div
          className="rounded-[16px] border border-[var(--ln)] px-8 max-[760px]:px-5 pt-9 pb-7"
          style={{ backgroundColor: 'var(--card)' }}
        >
          {/* Top Row: Identity + Social Icons */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <Link to="/" className="flex items-center gap-4 group">
              <img
                src={PROFILE.portraitPath}
                alt={PROFILE.name}
                className="w-16 h-16 rounded-[12px] object-cover object-top border border-[var(--ln)] shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div>
                <p className="text-[18px] leading-[24px] font-medium text-[var(--ink)] tracking-[-0.015em]">
                  {PROFILE.name}
                </p>
                <p className="text-[14.5px] leading-[22px] text-[var(--t2)] mt-0.5">
                  {PROFILE.shortRole} · {PROFILE.location}
                </p>
              </div>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="icon-circle"
                aria-label="Email Arun Ganesh"
                title="Email"
              >
                <MailIcon size={17} />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="icon-circle"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedinIcon size={17} />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="icon-circle"
                aria-label="GitHub"
                title="GitHub"
              >
                <GithubIcon size={17} />
              </a>
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="icon-circle"
                aria-label="Download Resume PDF"
                title="Download Resume"
              >
                <FileText size={17} strokeWidth={1.65} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Bottom Hairline Row: Links + Copyright */}
          <div className="mt-8 pt-6 border-t border-[var(--ln)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[14px]">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.id}
                  to={item.to}
                  className="text-[var(--t2)] hover:text-[var(--ink)] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <p className="text-[var(--t3)]">
              © {CURRENT_YEAR} {PROFILE.name}, {PROFILE.city}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
