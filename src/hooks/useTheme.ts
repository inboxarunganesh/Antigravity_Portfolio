import { useCallback, useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

const STORAGE_KEY = 'ag-theme'

function getInitialTheme(): Theme {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.classList.contains('dk') ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dk', theme === 'dark')
    root.style.colorScheme = theme
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  const toggleTheme = useCallback(
    (event?: React.MouseEvent<HTMLButtonElement>) => {
      const next: Theme = theme === 'dark' ? 'light' : 'dark'
      const root = document.documentElement

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches

      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { finished: Promise<void> }
      }

      if (!doc.startViewTransition || prefersReduced) {
        setTheme(next)
        return
      }

      if (event) {
        const rect = event.currentTarget.getBoundingClientRect()
        root.style.setProperty('--vt-x', `${rect.left + rect.width / 2}px`)
        root.style.setProperty('--vt-y', `${rect.top + rect.height / 2}px`)
      }

      root.classList.add('theme-spread')
      const transition = doc.startViewTransition(() => {
        root.classList.toggle('dk', next === 'dark')
        root.style.colorScheme = next
        setTheme(next)
      })
      transition.finished.finally(() => {
        root.classList.remove('theme-spread')
      })
    },
    [theme],
  )

  return { theme, toggleTheme }
}
