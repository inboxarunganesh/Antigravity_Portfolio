import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'

export function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollUp = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollUp}
          aria-label="Scroll to top"
          title="Back to top"
          initial={{ opacity: 0, y: 12, scale: 0.88 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.9 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.94 }}
          className="fixed right-6 bottom-6 max-[760px]:right-4 max-[760px]:bottom-[calc(76px+env(safe-area-inset-bottom))] z-40 w-11 h-11 rounded-full flex items-center justify-center border border-[var(--ln)] backdrop-blur-md text-[var(--ink)] hover:border-[var(--ln-strong)] cursor-pointer transition-colors"
          style={{
            backgroundColor: 'var(--nav-bg)',
            boxShadow: 'var(--sh)',
          }}
        >
          <ArrowUp size={17} strokeWidth={1.9} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
