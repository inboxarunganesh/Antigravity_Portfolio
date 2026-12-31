import { useEffect, useRef } from 'react'
import { PROFILE, PROJECTS } from '../data/portfolio'

interface OrbitNode {
  id: string
  tilt: number
  render: () => React.ReactNode
  hideOnMobile?: boolean
}

const ORBIT_NODES: OrbitNode[] = [
  // 1. Big floating Claude coral-terracotta starburst (no background box, like reference)
  {
    id: 'claude-burst',
    tilt: -8,
    render: () => (
      <div className="w-[116px] h-[116px] max-[900px]:w-[86px] max-[900px]:h-[86px] max-[639px]:w-[60px] max-[639px]:h-[60px] flex items-center justify-center drop-shadow-[0_12px_24px_rgba(217,119,87,0.3)]">
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <g fill="#D97757">
            <rect x="44" y="6" width="12" height="88" rx="6" />
            <rect x="44" y="6" width="12" height="88" rx="6" transform="rotate(30 50 50)" />
            <rect x="44" y="6" width="12" height="88" rx="6" transform="rotate(60 50 50)" />
            <rect x="44" y="6" width="12" height="88" rx="6" transform="rotate(90 50 50)" />
            <rect x="44" y="6" width="12" height="88" rx="6" transform="rotate(120 50 50)" />
            <rect x="44" y="6" width="12" height="88" rx="6" transform="rotate(150 50 50)" />
          </g>
        </svg>
      </div>
    ),
  },
  // 2. Sri Sumangali Events live colorful preview
  {
    id: 'sri-sumangali-preview',
    tilt: -4,
    hideOnMobile: true,
    render: () => (
      <div
        className="w-[170px] max-[900px]:w-[132px] rounded-[16px] p-1.5 border border-black/10"
        style={{ backgroundColor: '#ffffff', boxShadow: 'var(--sh)' }}
      >
        <img
          src="/images/srisumangali-hero.jpg"
          alt=""
          className="w-full h-[108px] max-[900px]:h-[84px] object-cover object-top rounded-[11px]"
        />
      </div>
    ),
  },
  // 3. FocusedYear deep forest squircle icon
  {
    id: 'focused-year-icon',
    tilt: 10,
    render: () => (
      <div
        className="w-[112px] h-[112px] max-[900px]:w-[82px] max-[900px]:h-[82px] max-[639px]:w-[58px] max-[639px]:h-[58px] rounded-[28px] max-[639px]:rounded-[16px] p-3.5 max-[639px]:p-2 flex items-center justify-center shadow-[0_18px_38px_-10px_rgba(20,56,44,0.45)]"
        style={{ background: 'linear-gradient(145deg, #f3faf6 0%, #dcf0e5 100%)' }}
      >
        <img
          src="/images/focused-year-icon.png"
          alt=""
          className="w-full h-full object-contain drop-shadow-sm"
        />
      </div>
    ),
  },
  // 4. Verified stat card (echoing reference's crisp white tilted "300+" tile)
  {
    id: 'shipped-stat',
    tilt: 6,
    hideOnMobile: true,
    render: () => (
      <div
        className="w-[144px] h-[144px] max-[900px]:w-[114px] max-[900px]:h-[114px] rounded-[22px] p-4.5 flex flex-col justify-between border border-[var(--ln)]"
        style={{ backgroundColor: 'var(--card)', boxShadow: 'var(--sh)' }}
      >
        <div className="text-[36px] max-[900px]:text-[28px] leading-none font-medium tracking-[-0.03em] text-[var(--ink)] tabular-nums">
          {PROJECTS.length}
        </div>
        <div className="text-[13px] max-[900px]:text-[11.5px] leading-[17px] text-[var(--t2)]">
          live web apps &amp; client sites shipped
        </div>
      </div>
    ),
  },
  // 5. Decimerix Finalutions full-color dashboard UI preview
  {
    id: 'decimerix-preview',
    tilt: 8,
    render: () => (
      <div
        className="w-[184px] max-[900px]:w-[138px] max-[639px]:w-[100px] rounded-[16px] p-1.5 border border-black/10"
        style={{ backgroundColor: '#ffffff', boxShadow: 'var(--sh)' }}
      >
        <img
          src="/images/decimerix-hero.png"
          alt=""
          className="w-full h-[116px] max-[900px]:h-[88px] max-[639px]:h-[64px] object-cover object-top rounded-[11px]"
        />
      </div>
    ),
  },
  // 6. Official 2winclouds vibrant blue circular logo
  {
    id: '2winclouds-logo',
    tilt: 0,
    render: () => (
      <div
        className="w-[110px] h-[110px] max-[900px]:w-[82px] max-[900px]:h-[82px] max-[639px]:w-[58px] max-[639px]:h-[58px] rounded-full overflow-hidden shadow-[0_18px_38px_-10px_rgba(24,132,247,0.45)]"
      >
        <img
          src="/images/2winclouds-logo.png"
          alt=""
          className="w-full h-full object-contain rounded-full"
        />
      </div>
    ),
  },
  // 7. VS Code vibrant blue floating squircle
  {
    id: 'vscode-color',
    tilt: -9,
    render: () => (
      <div
        className="w-[108px] h-[108px] max-[900px]:w-[80px] max-[900px]:h-[80px] max-[639px]:w-[56px] max-[639px]:h-[56px] rounded-[26px] max-[639px]:rounded-[15px] p-5 max-[639px]:p-3 flex items-center justify-center shadow-[0_18px_36px_-10px_rgba(0,122,204,0.42)]"
        style={{ background: 'linear-gradient(145deg, #1b9cf0 0%, #0066b8 100%)' }}
      >
        <svg viewBox="0 0 24 24" className="w-full h-full text-white" fill="currentColor" aria-hidden="true">
          <path d="M17.583 2.094a1.25 1.25 0 0 1 1.473.17l2.5 2.02c.28.227.444.57.444.932v13.568a1.2 1.2 0 0 1-.444.932l-2.5 2.02a1.25 1.25 0 0 1-1.635-.083L8.92 14.084l-3.79 2.885a.9.9 0 0 1-1.15-.046l-1.58-1.434a.9.9 0 0 1-.002-1.334L5.6 11.25 2.398 8.345a.9.9 0 0 1 .002-1.334l1.58-1.434a.9.9 0 0 1 1.15-.046l3.79 2.885 8.501-7.57a1.25 1.25 0 0 1 .162-.152Z" />
          <path d="M17.5 6.84 11.66 11.25 17.5 15.66V6.84Z" fill="#0b6cb8" opacity="0.5" />
        </svg>
      </div>
    ),
  },
  // 8. FocusedYear rich botanical app UI preview
  {
    id: 'focused-year-preview',
    tilt: -6,
    render: () => (
      <div
        className="w-[184px] max-[900px]:w-[138px] max-[639px]:w-[98px] rounded-[16px] p-1.5 border border-black/10"
        style={{ backgroundColor: '#132720', boxShadow: 'var(--sh)' }}
      >
        <img
          src="/images/my-planner-hero.jpg"
          alt=""
          className="w-full h-[116px] max-[900px]:h-[88px] max-[639px]:h-[62px] object-cover object-center rounded-[11px]"
        />
      </div>
    ),
  },
  // 9. Git iconic vermilion-orange diamond (pure floating colored icon)
  {
    id: 'git-color',
    tilt: 11,
    render: () => (
      <div className="w-[104px] h-[104px] max-[900px]:w-[78px] max-[900px]:h-[78px] max-[639px]:w-[54px] max-[639px]:h-[54px] flex items-center justify-center drop-shadow-[0_14px_26px_rgba(240,80,50,0.34)]">
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect x="18" y="18" width="64" height="64" rx="14" transform="rotate(45 50 50)" fill="#F05032" />
          <path d="M40 28L52 40M50 38V62M50 40L64 54" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
          <circle cx="50" cy="38" r="7.5" fill="#ffffff" />
          <circle cx="50" cy="64" r="7.5" fill="#ffffff" />
          <circle cx="64" cy="54" r="7.5" fill="#ffffff" />
        </svg>
      </div>
    ),
  },
  // 10. 2winclouds dark sleek site preview
  {
    id: '2winclouds-preview',
    tilt: 5,
    hideOnMobile: true,
    render: () => (
      <div
        className="w-[174px] max-[900px]:w-[132px] rounded-[16px] p-1.5 border border-white/10"
        style={{ backgroundColor: '#0c1622', boxShadow: 'var(--sh)' }}
      >
        <img
          src="/images/2winclouds-hero.png"
          alt=""
          className="w-full h-[108px] max-[900px]:h-[84px] object-cover object-top rounded-[11px]"
        />
      </div>
    ),
  },
  // 11. Jira vibrant royal-blue squircle badge
  {
    id: 'jira-color',
    tilt: -8,
    hideOnMobile: true,
    render: () => (
      <div
        className="w-[104px] h-[104px] max-[900px]:w-[78px] max-[900px]:h-[78px] rounded-[25px] p-5 flex items-center justify-center shadow-[0_18px_36px_-10px_rgba(38,132,255,0.44)]"
        style={{ background: 'linear-gradient(145deg, #2684FF 0%, #0052CC 100%)' }}
      >
        <svg viewBox="0 0 24 24" className="w-full h-full text-white" fill="currentColor" aria-hidden="true">
          <path d="M20.3 11.2 12 2.9 6.3 8.6 3.7 11.2a1.1 1.1 0 0 0 0 1.6l5.2 5.2L12 21.1l5.7-5.7 2.6-2.6a1.1 1.1 0 0 0 0-1.6ZM12 14.8 9.2 12 12 9.2l2.8 2.8L12 14.8Z" />
        </svg>
      </div>
    ),
  },
  // 12. Dark location card (echoing reference's dark editorial card)
  {
    id: 'location-dark',
    tilt: -5,
    hideOnMobile: true,
    render: () => (
      <div
        className="w-[146px] h-[126px] max-[900px]:w-[116px] max-[900px]:h-[104px] rounded-[22px] p-4 flex flex-col justify-between border border-white/10 shadow-[0_18px_38px_-12px_rgba(0,0,0,0.42)]"
        style={{ backgroundColor: '#111111', color: '#f5f5f5' }}
      >
        <div className="text-[11px] uppercase tracking-[0.06em] text-white/55">
          Based in
        </div>
        <div>
          <div className="text-[16px] max-[900px]:text-[14px] font-medium leading-tight">
            {PROFILE.city}
          </div>
          <div className="text-[11.5px] text-white/60 mt-1">
            Open to full-time
          </div>
        </div>
      </div>
    ),
  },
]

export function HeroOrbit() {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])
  const angleRef = useRef(-0.18)
  const lastScrollRef = useRef(0)
  const boostRef = useRef(0)
  const lastTimeRef = useRef<number | null>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    lastScrollRef.current = window.scrollY

    const getRadii = () => {
      const w = window.innerWidth
      if (w >= 1360) return { rx: 635, ry: 335 }
      if (w >= 1100) return { rx: 560, ry: 310 }
      if (w >= 860) return { rx: 430, ry: 275 }
      if (w >= 640) return { rx: 325, ry: 245 }
      return { rx: 205, ry: 275 }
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
        const node = ORBIT_NODES[nodeIdx]
        if (!el) return
        // Positive angle advances clockwise in screen coordinates (x right, y down)
        const theta = angle + (pos / total) * Math.PI * 2 - Math.PI / 2
        const x = Math.cos(theta) * rx
        const y = Math.sin(theta) * ry

        // Keep orbiting colors vivid & sharp; gently soften only near far outer edges/bottom
        const bottomFactor = Math.max(0, Math.sin(theta))
        const scale = isMobile ? 0.88 : 0.96 + 0.08 * (1 - bottomFactor * 0.35)
        const opacity = isMobile
          ? 0.48 + 0.24 * (1 - bottomFactor * 0.5)
          : 0.88 + 0.12 * (1 - bottomFactor * 0.25)

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) rotate(${node.tilt}deg) scale(${scale.toFixed(3)})`
        el.style.opacity = `${Math.max(0.45, Math.min(1, opacity)).toFixed(3)}`
      })
    }

    layoutItems(angleRef.current)
    if (prefersReduced) return

    const onScroll = () => {
      const currentY = window.scrollY
      const delta = Math.abs(currentY - lastScrollRef.current)
      lastScrollRef.current = currentY
      boostRef.current = Math.min(1.8, boostRef.current + delta * 0.0085)
    }

    const onResize = () => layoutItems(angleRef.current)

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })

    let rafId = 0
    const baseSpeed = 0.05 // Calm, premium clockwise drift (rad/sec)

    const tick = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now
      }
      const dt = Math.min(0.05, (now - lastTimeRef.current) / 1000)
      lastTimeRef.current = now

      const damping = Math.exp(-3.4 * dt)
      boostRef.current *= damping
      if (boostRef.current < 0.0005) boostRef.current = 0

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

      {/* Dreamy edge blur feathering matching reference camera depth-of-field */}
      <div className="hero-edge-fade-l" />
      <div className="hero-edge-fade-r" />
      <div className="hero-edge-fade-b" />
    </div>
  )
}
