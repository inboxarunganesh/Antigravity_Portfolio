import { useEffect, useRef } from 'react'
import { PROFILE } from '../data/portfolio'
import { ToolIcon } from './ToolIcons'

interface OrbitNode {
  id: string
  render: () => React.ReactNode
  hideOnMobile?: boolean
}

const ORBIT_NODES: OrbitNode[] = [
  {
    id: 'decimerix',
    render: () => (
      <div
        className="w-[124px] max-[760px]:w-[82px] rounded-[12px] p-1.5 border border-[var(--ln)]"
        style={{ backgroundColor: 'var(--card)', boxShadow: 'var(--sh)' }}
      >
        <img
          src="/images/decimerix-hero.png"
          alt=""
          className="w-full h-[74px] max-[760px]:h-[48px] object-cover object-top rounded-[7px]"
        />
        <p className="mt-1 px-0.5 text-[10.5px] max-[760px]:hidden font-medium text-[var(--ink)] truncate">
          Decimerix
        </p>
      </div>
    ),
  },
  {
    id: 'claude',
    render: () => (
      <div
        className="w-[64px] h-[64px] max-[760px]:w-[48px] max-[760px]:h-[48px] rounded-[16px] flex items-center justify-center border border-[var(--ln)] text-[var(--ink)]"
        style={{ backgroundColor: 'var(--card)', boxShadow: 'var(--sh)' }}
      >
        <ToolIcon id="claude" size={26} />
      </div>
    ),
  },
  {
    id: '2winclouds-logo',
    render: () => (
      <div
        className="w-[68px] h-[68px] max-[760px]:w-[50px] max-[760px]:h-[50px] rounded-full overflow-hidden border border-[var(--ln)] p-0.5"
        style={{ backgroundColor: 'var(--card)', boxShadow: 'var(--sh)' }}
      >
        <img
          src="/images/2winclouds-logo.png"
          alt=""
          className="w-full h-full object-contain rounded-full"
        />
      </div>
    ),
  },
  {
    id: 'stack-dark',
    hideOnMobile: true,
    render: () => (
      <div
        className="rounded-[12px] px-3.5 py-2.5 border border-white/10"
        style={{
          backgroundColor: 'var(--pan)',
          color: 'var(--pan-text)',
          boxShadow: 'var(--sh)',
        }}
      >
        <div className="text-[10px] uppercase tracking-[0.06em] text-[var(--pan-muted)]">
          Core stack
        </div>
        <div className="text-[12px] font-medium whitespace-nowrap mt-0.5">
          C · C++ · Java · JS
        </div>
      </div>
    ),
  },
  {
    id: 'vscode',
    render: () => (
      <div
        className="w-[62px] h-[62px] max-[760px]:w-[46px] max-[760px]:h-[46px] rounded-[15px] flex items-center justify-center border border-[var(--ln)] text-[var(--ink)]"
        style={{ backgroundColor: 'var(--card)', boxShadow: 'var(--sh)' }}
      >
        <ToolIcon id="vscode" size={25} />
      </div>
    ),
  },
  {
    id: '2winclouds-site',
    render: () => (
      <div
        className="w-[120px] max-[760px]:w-[78px] rounded-[12px] p-1.5 border border-[var(--ln)]"
        style={{ backgroundColor: 'var(--card)', boxShadow: 'var(--sh)' }}
      >
        <img
          src="/images/2winclouds-hero.png"
          alt=""
          className="w-full h-[70px] max-[760px]:h-[46px] object-cover object-top rounded-[7px]"
        />
        <p className="mt-1 px-0.5 text-[10.5px] max-[760px]:hidden font-medium text-[var(--ink)] truncate">
          2winclouds
        </p>
      </div>
    ),
  },
  {
    id: 'vercel',
    render: () => (
      <div
        className="w-[62px] h-[62px] max-[760px]:w-[46px] max-[760px]:h-[46px] rounded-[15px] flex items-center justify-center border border-[var(--ln)]"
        style={{
          backgroundColor: 'var(--pan)',
          color: 'var(--pan-text)',
          boxShadow: 'var(--sh)',
        }}
      >
        <ToolIcon id="vercel" size={22} />
      </div>
    ),
  },
  {
    id: 'git',
    hideOnMobile: true,
    render: () => (
      <div
        className="w-[60px] h-[60px] rounded-[15px] flex items-center justify-center border border-[var(--ln)] text-[var(--ink)]"
        style={{ backgroundColor: 'var(--card)', boxShadow: 'var(--sh)' }}
      >
        <ToolIcon id="git" size={24} />
      </div>
    ),
  },
  {
    id: 'city',
    hideOnMobile: true,
    render: () => (
      <div
        className="rounded-[12px] px-3.5 py-2.5 border border-[var(--ln)]"
        style={{ backgroundColor: 'var(--card)', boxShadow: 'var(--sh)' }}
      >
        <div className="text-[10px] uppercase tracking-[0.06em] text-[var(--t3)]">
          Based in
        </div>
        <div className="text-[12px] font-medium text-[var(--ink)] whitespace-nowrap mt-0.5">
          {PROFILE.location}
        </div>
      </div>
    ),
  },
  {
    id: 'notion',
    render: () => (
      <div
        className="w-[60px] h-[60px] max-[760px]:w-[46px] max-[760px]:h-[46px] rounded-[15px] flex items-center justify-center border border-[var(--ln)] text-[var(--ink)]"
        style={{ backgroundColor: 'var(--card)', boxShadow: 'var(--sh)' }}
      >
        <ToolIcon id="notion" size={23} />
      </div>
    ),
  },
]

export function HeroOrbit() {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])
  const angleRef = useRef(0)
  const lastScrollRef = useRef(0)
  const boostRef = useRef(0)
  const lastTimeRef = useRef<number | null>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    lastScrollRef.current = window.scrollY

    const getRadii = () => {
      const w = window.innerWidth
      if (w >= 1200) return { rx: 560, ry: 275, count: ORBIT_NODES.length }
      if (w >= 900) return { rx: 430, ry: 250, count: ORBIT_NODES.length }
      if (w >= 640) return { rx: 320, ry: 220, count: ORBIT_NODES.length }
      return { rx: 185, ry: 175, count: ORBIT_NODES.filter((n) => !n.hideOnMobile).length }
    }

    const layoutItems = (angle: number) => {
      const w = window.innerWidth
      const isMobile = w < 640
      const { rx, ry } = getRadii()
      const activeIndices: number[] = []
      ORBIT_NODES.forEach((node, idx) => {
        if (!isMobile || !node.hideOnMobile) {
          activeIndices.push(idx)
        }
      })

      const total = activeIndices.length
      activeIndices.forEach((nodeIdx, pos) => {
        const el = itemRefs.current[nodeIdx]
        if (!el) return
        // Positive angle advances clockwise in screen coordinates (x right, y down)
        const theta = angle + (pos / total) * Math.PI * 2 - Math.PI / 2
        const x = Math.cos(theta) * rx
        const y = Math.sin(theta) * ry

        // Subtle atmospheric depth near outer left/right/bottom margins
        const edgeFactor = Math.abs(Math.cos(theta))
        const bottomFactor = Math.max(0, Math.sin(theta))
        const scale = isMobile ? 0.92 : 0.92 + 0.1 * (1 - bottomFactor * 0.4)
        const opacity = isMobile
          ? 0.42 + 0.28 * (1 - bottomFactor * 0.5)
          : 0.62 + 0.34 * (1 - edgeFactor * 0.25 - bottomFactor * 0.35)

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) scale(${scale.toFixed(3)})`
        el.style.opacity = `${Math.max(0.28, Math.min(0.98, opacity)).toFixed(3)}`
      })
    }

    // Place initial balanced frame immediately
    layoutItems(angleRef.current)
    if (prefersReduced) return

    const onScroll = () => {
      const currentY = window.scrollY
      const delta = Math.abs(currentY - lastScrollRef.current)
      lastScrollRef.current = currentY
      // Accumulate gentle scroll energy without ever jumping angle
      boostRef.current = Math.min(1.6, boostRef.current + delta * 0.008)
    }

    const onResize = () => layoutItems(angleRef.current)

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })

    let rafId = 0
    const baseSpeed = 0.055 // Calm clockwise rotation (radians/sec)

    const tick = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now
      }
      const dt = Math.min(0.05, (now - lastTimeRef.current) / 1000)
      lastTimeRef.current = now

      // Smoothly decay scroll boost back to 0 when scrolling stops
      const damping = Math.exp(-3.4 * dt)
      boostRef.current *= damping
      if (boostRef.current < 0.0005) boostRef.current = 0

      // Continuous clockwise progression (never resets)
      angleRef.current += (baseSpeed + boostRef.current * 0.72) * dt
      layoutItems(angleRef.current)

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <div
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="relative w-full h-full">
        {ORBIT_NODES.map((node, idx) => (
          <div
            key={node.id}
            ref={(el) => {
              itemRefs.current[idx] = el
            }}
            className={`absolute left-1/2 top-1/2 will-change-transform ${
              node.hideOnMobile ? 'max-[639px]:hidden' : ''
            }`}
            style={{ zIndex: 2 }}
          >
            {node.render()}
          </div>
        ))}
      </div>

      {/* Soft edge feathering keeps outer orbital items dreamy and center copy ultra-legible */}
      <div className="hero-edge-fade-l" />
      <div className="hero-edge-fade-r" />
      <div className="hero-edge-fade-b" />
    </div>
  )
}
