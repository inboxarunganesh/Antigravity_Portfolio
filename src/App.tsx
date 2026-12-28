import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AboutSection } from './components/AboutSection'
import { ContactSection } from './components/ContactSection'
import { EducationSection } from './components/EducationSection'
import { ExperienceSection } from './components/ExperienceSection'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import { NAV_ITEMS } from './data/portfolio'
import { useScrollState } from './hooks/useActiveSection'
import { useTheme } from './hooks/useTheme'

export function App() {
  const { theme, toggleTheme } = useTheme()
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), [])
  const { activeId, isTight } = useScrollState(sectionIds)
  const [toast, setToast] = useState<string | null>(null)
  const timerRef = useRef<number | null>(null)

  const notify = useCallback((message: string) => {
    setToast(message)
    if (timerRef.current) {
      window.clearTimeout(timerRef.current)
    }
    timerRef.current = window.setTimeout(() => {
      setToast(null)
    }, 2400)
  }, [])

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100svh] bg-[var(--bg)] text-[var(--ink)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:px-4 focus:py-2 focus:bg-[var(--ink)] focus:text-[var(--ink-fg)]"
        >
          Skip to content
        </a>

        <Navbar
          activeId={activeId}
          isTight={isTight}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main id="main-content" className="overflow-x-clip">
          <Hero />
          <AboutSection onNotify={notify} />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <EducationSection />
          <ContactSection onNotify={notify} />
        </main>

        <Footer />

        {/* Subtle toast notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="fixed bottom-6 max-[760px]:bottom-24 left-1/2 -translate-x-1/2 z-[60] inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[14px] font-medium bg-[var(--ink)] text-[var(--ink-fg)] border border-white/10"
              style={{ boxShadow: 'var(--sh)' }}
            >
              <Check size={15} strokeWidth={2.2} aria-hidden="true" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}

export default App
