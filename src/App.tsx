import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { ScrollManager } from './components/ScrollManager'
import { ScrollToTop } from './components/ScrollToTop'
import { useTheme } from './hooks/useTheme'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { ExperiencePage } from './pages/ExperiencePage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { ProjectsPage } from './pages/ProjectsPage'

export function App() {
  const location = useLocation()
  const { theme, toggleTheme } = useTheme()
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
      <div className="min-h-[100svh] flex flex-col bg-[var(--bg)] text-[var(--ink)]">
        <ScrollManager />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:px-4 focus:py-2 focus:bg-[var(--ink)] focus:text-[var(--ink-fg)]"
        >
          Skip to content
        </a>

        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main id="main-content" className="flex-1 overflow-x-clip">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            >
              <Routes location={location}>
                <Route path="/" element={<HomePage onNotify={notify} />} />
                <Route path="/about" element={<AboutPage onNotify={notify} />} />
                <Route path="/projects" element={<ProjectsPage onNotify={notify} />} />
                <Route
                  path="/projects/:slug"
                  element={<ProjectDetailPage onNotify={notify} />}
                />
                <Route
                  path="/experience"
                  element={<ExperiencePage onNotify={notify} />}
                />
                <Route path="/contact" element={<ContactPage onNotify={notify} />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
        <ScrollToTop />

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
