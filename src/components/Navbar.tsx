import { motion } from 'framer-motion'
import {
  Briefcase,
  FolderKanban,
  Home,
  Mail,
  Moon,
  Sun,
  User,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV_ITEMS, PROFILE } from '../data/portfolio'

interface NavbarProps {
  theme: 'light' | 'dark'
  onToggleTheme: (e: React.MouseEvent<HTMLButtonElement>) => void
}

const ICONS = {
  home: Home,
  about: User,
  projects: FolderKanban,
  experience: Briefcase,
  contact: Mail,
} as const

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const { pathname } = useLocation()
  const [isTight, setIsTight] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsTight(window.scrollY > 56)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isRouteActive = (to: string) => {
    if (to === '/') return pathname === '/'
    return pathname === to || pathname.startsWith(`${to}/`)
  }

  return (
    <>
      {/* Mobile-only top identity bar */}
      <div className="fixed top-0 inset-x-0 z-40 hidden max-[760px]:flex items-center justify-between px-4 pt-3 pb-2 pointer-events-none">
        <Link
          to="/"
          className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full pr-3.5 pl-1 py-1 backdrop-blur-md border border-[var(--ln)]"
          style={{
            backgroundColor: 'var(--nav-bg)',
            boxShadow: 'var(--sh)',
          }}
        >
          <img
            src={PROFILE.portraitPath}
            alt={PROFILE.name}
            className="w-8 h-8 rounded-full object-cover object-top"
          />
          <span className="text-[14px] font-medium tracking-[-0.01em] text-[var(--ink)]">
            {PROFILE.name}
          </span>
        </Link>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          className="pointer-events-auto w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md border border-[var(--ln)] text-[var(--ink)] cursor-pointer transition-transform active:scale-95"
          style={{
            backgroundColor: 'var(--nav-bg)',
            boxShadow: 'var(--sh)',
          }}
        >
          {theme === 'dark' ? (
            <Sun size={17} strokeWidth={1.7} />
          ) : (
            <Moon size={17} strokeWidth={1.7} />
          )}
        </button>
      </div>

      {/* Desktop / tablet top floating bar; mobile bottom floating dock */}
      <header
        aria-label="Primary navigation"
        className="fixed z-50 left-1/2 -translate-x-1/2 top-4 max-[760px]:top-auto max-[760px]:bottom-[calc(14px+env(safe-area-inset-bottom))] w-full px-5 max-[760px]:px-3 pointer-events-none"
      >
        <div
          className="mx-auto flex items-center justify-between gap-3 max-[760px]:justify-center transition-[max-width] duration-700"
          style={{
            maxWidth: isTight ? '740px' : '1180px',
            transitionTimingFunction: 'var(--out)',
          }}
        >
          {/* Left brand identity */}
          <Link
            to="/"
            className="pointer-events-auto max-[760px]:hidden inline-flex items-center rounded-full p-1 transition-all duration-500 border"
            style={{
              backgroundColor: isTight ? 'var(--nav-bg)' : 'transparent',
              borderColor: isTight ? 'var(--ln)' : 'transparent',
              boxShadow: isTight ? 'var(--sh)' : 'none',
              backdropFilter: isTight ? 'blur(12px)' : 'none',
              transitionTimingFunction: 'var(--out)',
            }}
            aria-label={PROFILE.name}
          >
            <img
              src={PROFILE.portraitPath}
              alt={PROFILE.name}
              className="w-10 h-10 rounded-full object-cover object-top shrink-0"
            />
            <span
              className="overflow-hidden whitespace-nowrap text-[15px] font-medium tracking-[-0.01em] text-[var(--ink)] transition-all duration-500"
              style={{
                maxWidth: isTight ? '0px' : '140px',
                opacity: isTight ? 0 : 1,
                paddingLeft: isTight ? '0px' : '10px',
                paddingRight: isTight ? '0px' : '12px',
                transitionTimingFunction: 'var(--out)',
              }}
            >
              {PROFILE.name}
            </span>
          </Link>

          {/* Center frosted-glass floating pill */}
          <nav
            className="pointer-events-auto inline-flex items-center gap-0.5 rounded-full p-1.5 backdrop-blur-md border border-[var(--ln)]"
            style={{
              backgroundColor: 'var(--nav-bg)',
              boxShadow: 'var(--sh)',
            }}
          >
            {NAV_ITEMS.map((item) => {
              const Icon = ICONS[item.id]
              const isActive = isRouteActive(item.to)
              return (
                <NavLink
                  key={item.id}
                  to={item.to}
                  end={item.to === '/'}
                  aria-label={item.label}
                  className="relative inline-flex items-center gap-1.5 rounded-full px-3.5 max-[1000px]:px-2.5 py-2 text-[14.5px] leading-none font-medium transition-colors duration-200 whitespace-nowrap"
                  style={{
                    color: isActive ? 'var(--ink)' : 'var(--t2)',
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full"
                      style={{
                        backgroundColor: 'var(--nav-active)',
                        boxShadow: 'var(--nav-active-sh)',
                      }}
                    />
                  )}
                  <Icon
                    size={15.5}
                    strokeWidth={1.7}
                    className="relative z-10 shrink-0"
                    aria-hidden="true"
                  />
                  <span
                    className={`relative z-10 ${
                      isActive ? 'inline' : 'max-[1000px]:hidden'
                    }`}
                  >
                    {item.label}
                  </span>
                </NavLink>
              )
            })}

            {/* Divider + Theme toggle (desktop/tablet) */}
            <span
              className="mx-1 h-5 w-px bg-[var(--ln)] max-[760px]:hidden"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
              }
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              className="max-[760px]:hidden w-9 h-9 rounded-full inline-flex items-center justify-center text-[var(--t2)] hover:text-[var(--ink)] hover:bg-[var(--soft)] transition-colors cursor-pointer"
            >
              <motion.span
                key={theme}
                initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
                className="inline-flex"
              >
                {theme === 'dark' ? (
                  <Sun size={16} strokeWidth={1.75} />
                ) : (
                  <Moon size={16} strokeWidth={1.75} />
                )}
              </motion.span>
            </button>
          </nav>

          {/* Right Say Hello pill CTA */}
          <Link
            to="/contact"
            className="pointer-events-auto wave-trigger inline-flex items-center justify-center rounded-full h-11 min-w-11 px-4 max-[760px]:px-0 max-[760px]:w-11 bg-[var(--ink)] text-[var(--ink-fg)] text-[14.5px] font-medium hover:bg-[var(--ink-hover)] transition-all duration-500"
            style={{
              boxShadow: 'var(--sh)',
              paddingInline: isTight ? '10px' : undefined,
              transitionTimingFunction: 'var(--out)',
            }}
            aria-label="Say hello"
          >
            <span className="wave-hand text-[16px] leading-none" aria-hidden="true">
              👋
            </span>
            <span
              className="overflow-hidden whitespace-nowrap max-[760px]:hidden transition-all duration-500"
              style={{
                maxWidth: isTight ? '0px' : '82px',
                opacity: isTight ? 0 : 1,
                marginLeft: isTight ? '0px' : '8px',
                transitionTimingFunction: 'var(--out)',
              }}
            >
              Say hello
            </span>
          </Link>
        </div>
      </header>
    </>
  )
}
