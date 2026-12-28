import { useEffect, useState } from 'react'

export function useScrollState(sectionIds: readonly string[]) {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'home')
  const [isTight, setIsTight] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setIsTight(window.scrollY > 56)

      // Determine active section based on scroll position
      const marker = window.scrollY + Math.min(window.innerHeight * 0.32, 260)
      let current = sectionIds[0] ?? 'home'

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.offsetTop <= marker) {
          current = id
        }
      }

      // Snap to last section when near the bottom
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        const contact = document.getElementById('contact')
        if (contact && sectionIds.includes('skills')) {
          current = sectionIds[sectionIds.length - 1]
        }
      }

      setActiveId(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [sectionIds])

  return { activeId, isTight }
}
