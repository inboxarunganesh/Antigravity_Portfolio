import { ArrowRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import {
  computeGitHubStats,
  GITHUB_SNAPSHOT,
  type GitHubDay,
  type GitHubStats,
} from '../data/github'
import { Reveal } from './Reveal'

interface ProjectedPoint {
  x: number
  y: number
  depth: number
}

interface HoverInfo {
  day: GitHubDay
  x: number
  y: number
  width: number
}

interface CarEntity {
  lane: 'north' | 'south'
  pos: number // week coordinate along board
  speed: number
  color: string
  dir: 1 | -1
}

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

function formatReadableDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`)
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

function getBuildingColors(level: 1 | 2 | 3 | 4, isDark: boolean) {
  if (isDark) {
    switch (level) {
      case 1:
        return { top: '#68d391', sideA: '#3ca367', sideB: '#2a7d4c', win: 'rgba(230,255,237,0.65)' }
      case 2:
        return { top: '#3fb950', sideA: '#2c8e3d', sideB: '#1f6a2d', win: 'rgba(230,255,237,0.75)' }
      case 3:
        return { top: '#2ea043', sideA: '#1f7431', sideB: '#165523', win: 'rgba(218,255,228,0.85)' }
      case 4:
        return { top: '#238636', sideA: '#185e26', sideB: '#10441a', win: 'rgba(218,255,228,0.92)' }
    }
  }
  switch (level) {
    case 1:
      return { top: '#9be9a8', sideA: '#78d48b', sideB: '#5ec174', win: 'rgba(255,255,255,0.58)' }
    case 2:
      return { top: '#40c463', sideA: '#2fa850', sideB: '#258c41', win: 'rgba(240,255,244,0.65)' }
    case 3:
      return { top: '#30a14e', sideA: '#24823e', sideB: '#1c6831', win: 'rgba(235,255,240,0.7)' }
    case 4:
      return { top: '#216e39', sideA: '#18552b', sideB: '#124020', win: 'rgba(220,255,230,0.78)' }
  }
}

function getLevel(count: number, maxCount: number): 1 | 2 | 3 | 4 {
  if (maxCount <= 1) return 2
  const ratio = count / maxCount
  if (ratio <= 0.2) return 1
  if (ratio <= 0.45) return 2
  if (ratio <= 0.78) return 3
  return 4
}

function pointInPolygon(px: number, py: number, pts: { x: number; y: number }[]) {
  let inside = false
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i].x
    const yi = pts[i].y
    const xj = pts[j].x
    const yj = pts[j].y
    const intersect =
      yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi
    if (intersect) inside = !inside
  }
  return inside
}

function createCars(weeksCount: number): CarEntity[] {
  const palette = ['#d9483b', '#3b82f6', '#e0a236', '#4b5563', '#6b7280']
  return [
    { lane: 'north', pos: 3, speed: 2.3, color: palette[0], dir: 1 },
    { lane: 'north', pos: 19, speed: 1.9, color: palette[1], dir: 1 },
    { lane: 'north', pos: 37, speed: 2.5, color: palette[2], dir: 1 },
    { lane: 'south', pos: weeksCount - 6, speed: 2.1, color: palette[3], dir: -1 },
    { lane: 'south', pos: 28, speed: 2.6, color: palette[0], dir: -1 },
    { lane: 'south', pos: 12, speed: 1.8, color: palette[1], dir: -1 },
    { lane: 'south', pos: 43, speed: 2.2, color: palette[4], dir: -1 },
  ]
}

export function GitHubCity() {
  const [stats, setStats] = useState<GitHubStats>(GITHUB_SNAPSHOT)
  const [hoverInfo, setHoverInfo] = useState<HoverInfo | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const stateRef = useRef({
    yaw: 0.56,
    yawVel: 0,
    isDragging: false,
    lastPointerX: 0,
    pointerX: -9999,
    pointerY: -9999,
    hoveredDate: null as string | null,
    riseProgress: 0,
    hasEntered: false,
    isDark: false,
    cars: createCars(GITHUB_SNAPSHOT.weeksCount),
  })

  // Quiet live refresh from public GitHub contributions endpoint (graceful fallback to verified snapshot)
  useEffect(() => {
    let cancelled = false
    fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_SNAPSHOT.username}?y=last`,
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (cancelled || !json || !Array.isArray(json.contributions)) return
        const mapped: GitHubDay[] = []
        let week = 0
        json.contributions.forEach(
          (entry: { date?: string; count?: number }, idx: number) => {
            if (!entry.date || typeof entry.count !== 'number') return
            const d = new Date(`${entry.date}T00:00:00Z`)
            const weekday = d.getUTCDay()
            if (idx > 0 && weekday === 0) week += 1
            mapped.push({
              date: entry.date,
              count: entry.count,
              week,
              weekday,
            })
          },
        )
        if (mapped.length > 300) {
          const total =
            typeof json.total?.lastYear === 'number'
              ? json.total.lastYear
              : undefined
          const next = computeGitHubStats(mapped, total)
          setStats(next)
          stateRef.current.cars = createCars(next.weeksCount)
        }
      })
      .catch(() => {
        // Keep verified snapshot silently
      })
    return () => {
      cancelled = true
    }
  }, [])

  // Trigger rise animation when scrolled into view
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      stateRef.current.hasEntered = true
      stateRef.current.riseProgress = 1
      return
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          stateRef.current.hasEntered = true
          obs.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  // Observe light/dark theme class changes on <html>
  useEffect(() => {
    const root = document.documentElement
    const syncTheme = () => {
      stateRef.current.isDark = root.classList.contains('dk')
    }
    syncTheme()
    const mo = new MutationObserver(syncTheme)
    mo.observe(root, { attributes: true, attributeFilter: ['class'] })
    return () => mo.disconnect()
  }, [])

  // Main interactive isometric canvas loop
  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = containerRef.current
    if (!canvas || !wrap) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pitch = 0.56
    const sinP = Math.sin(pitch)
    const cosP = Math.cos(pitch)

    // Precompute month tick positions along week axis
    const monthLabels: { week: number; label: string }[] = []
    let lastMonthKey = ''
    for (const d of stats.days) {
      if (d.weekday !== 0 && d.week !== 0) continue
      const dt = new Date(`${d.date}T00:00:00Z`)
      const key = `${dt.getUTCFullYear()}-${dt.getUTCMonth()}`
      if (key !== lastMonthKey) {
        const last = monthLabels[monthLabels.length - 1]
        if (!last || d.week - last.week >= 3) {
          monthLabels.push({
            week: d.week,
            label: MONTH_NAMES[dt.getUTCMonth()],
          })
          lastMonthKey = key
        }
      }
    }

    let width = 760
    let height = 380

    const resize = () => {
      const rect = wrap.getBoundingClientRect()
      width = Math.max(300, rect.width)
      height = Math.max(250, Math.min(400, width * 0.52))
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(wrap)

    const weeks = stats.weeksCount
    const halfW = weeks / 2
    const rows = 7
    const halfH = rows / 2
    const maxCount = Math.max(1, stats.mostInOneDay)

    const drawQuad = (
      pts: ProjectedPoint[],
      fill: string,
      stroke?: string,
      lineWidth = 0.75,
    ) => {
      ctx.beginPath()
      ctx.moveTo(pts[0].x, pts[0].y)
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y)
      ctx.closePath()
      ctx.fillStyle = fill
      ctx.fill()
      if (stroke) {
        ctx.strokeStyle = stroke
        ctx.lineWidth = lineWidth
        ctx.stroke()
      }
    }

    let rafId = 0
    let lastTime = performance.now()

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      const st = stateRef.current

      // Smooth rise entrance
      if (st.hasEntered && st.riseProgress < 1) {
        st.riseProgress = Math.min(1, st.riseProgress + dt * 0.95)
      }

      // Apply drag inertia
      if (!st.isDragging && Math.abs(st.yawVel) > 0.0001) {
        st.yaw += st.yawVel
        st.yawVel *= Math.exp(-5 * dt)
      }

      // Update tiny cars along north/south perimeter roads
      if (!prefersReduced) {
        for (const car of st.cars) {
          car.pos += car.dir * car.speed * dt
          if (car.dir === 1 && car.pos > weeks + 0.3) car.pos = -0.3
          if (car.dir === -1 && car.pos < -0.3) car.pos = weeks + 0.3
        }
      }

      ctx.clearRect(0, 0, width, height)

      const dark = st.isDark
      const sinY = Math.sin(st.yaw)
      const cosY = Math.cos(st.yaw)

      // Fit projected board width dynamically across rotation angles
      const span =
        Math.abs(cosY) * (weeks + 4) + Math.abs(sinY) * (rows + 5)
      const unit = Math.min(width / (span * 1.04), height / 15.5)
      const cx = width * 0.5
      const cy = height * 0.56

      const project = (wx: number, wy: number, wz: number): ProjectedPoint => {
        const rx = wx * cosY - wz * sinY
        const rz = wx * sinY + wz * cosY
        return {
          x: cx + rx * unit,
          y: cy + rz * sinP * unit - wy * cosP * unit,
          depth: rz,
        }
      }

      const slabPadX = 0.85
      const slabPadZ = 1.05
      const slabThick = 0.48
      const x0 = -halfW - slabPadX
      const x1 = halfW + slabPadX
      const z0 = -halfH - slabPadZ
      const z1 = halfH + slabPadZ

      // Soft ambient drop shadow beneath board
      const shPts = [
        project(x0, -slabThick - 0.14, z0),
        project(x1, -slabThick - 0.14, z0),
        project(x1, -slabThick - 0.14, z1),
        project(x0, -slabThick - 0.14, z1),
      ]
      drawQuad(
        shPts,
        dark ? 'rgba(0,0,0,0.42)' : 'rgba(0,0,0,0.055)',
      )

      // Slab side faces (draw visible faces only based on normal)
      const slabSideColorA = dark ? '#1a1a1a' : '#dfdfdf'
      const slabSideColorB = dark ? '#141414' : '#d2d2d2'
      const slabSides = [
        {
          nz: -1,
          nx: 0,
          pts: [
            project(x0, 0, z0),
            project(x1, 0, z0),
            project(x1, -slabThick, z0),
            project(x0, -slabThick, z0),
          ],
          color: slabSideColorA,
        },
        {
          nz: 1,
          nx: 0,
          pts: [
            project(x1, 0, z1),
            project(x0, 0, z1),
            project(x0, -slabThick, z1),
            project(x1, -slabThick, z1),
          ],
          color: slabSideColorA,
        },
        {
          nz: 0,
          nx: 1,
          pts: [
            project(x1, 0, z0),
            project(x1, 0, z1),
            project(x1, -slabThick, z1),
            project(x1, -slabThick, z0),
          ],
          color: slabSideColorB,
        },
        {
          nz: 0,
          nx: -1,
          pts: [
            project(x0, 0, z1),
            project(x0, 0, z0),
            project(x0, -slabThick, z0),
            project(x0, -slabThick, z1),
          ],
          color: slabSideColorB,
        },
      ]
      for (const side of slabSides) {
        const viewDot = side.nx * sinY + side.nz * cosY
        if (viewDot > 0) drawQuad(side.pts, side.color)
      }

      // Slab top surface
      const topPts = [
        project(x0, 0, z0),
        project(x1, 0, z0),
        project(x1, 0, z1),
        project(x0, 0, z1),
      ]
      drawQuad(
        topPts,
        dark ? '#202020' : '#f3f3f3',
        dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
      )

      // Subtle perimeter boulevard roads for tiny cars
      const roadColor = dark ? '#2a2a2a' : '#e6e6e6'
      const drawRoad = (rz0: number, rz1: number) => {
        drawQuad(
          [
            project(-halfW - 0.35, 0.005, rz0),
            project(halfW + 0.35, 0.005, rz0),
            project(halfW + 0.35, 0.005, rz1),
            project(-halfW - 0.35, 0.005, rz1),
          ],
          roadColor,
        )
      }
      drawRoad(-halfH - 0.72, -halfH - 0.16)
      drawRoad(halfH + 0.16, halfH + 0.72)

      // Subtle empty grid lots (painter order not required since flat)
      const lotFill = dark ? '#272727' : '#e9e9e9'
      const lotStroke = dark ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.75)'
      const pad = 0.09
      for (const d of stats.days) {
        const wx0 = d.week - halfW + pad
        const wx1 = d.week - halfW + 1 - pad
        const wz0 = d.weekday - halfH + pad
        const wz1 = d.weekday - halfH + 1 - pad
        const isHoveredEmpty = st.hoveredDate === d.date && d.count === 0
        drawQuad(
          [
            project(wx0, 0.008, wz0),
            project(wx1, 0.008, wz0),
            project(wx1, 0.008, wz1),
            project(wx0, 0.008, wz1),
          ],
          isHoveredEmpty ? (dark ? '#3a3a3a' : '#d5d5d5') : lotFill,
          lotStroke,
          0.6,
        )
      }

      // Draw tiny isometric cars on north/south lanes
      for (const car of st.cars) {
        const wzCenter = car.lane === 'north' ? -halfH - 0.44 : halfH + 0.44
        const wxCenter = car.pos - halfW
        const cw = 0.28
        const cd = 0.14
        const ch = 0.15
        const cp = [
          project(wxCenter - cw, ch, wzCenter - cd),
          project(wxCenter + cw, ch, wzCenter - cd),
          project(wxCenter + cw, ch, wzCenter + cd),
          project(wxCenter - cw, ch, wzCenter + cd),
        ]
        drawQuad(cp, car.color)
        const cf = [
          project(wxCenter - cw, 0.02, wzCenter + cd),
          project(wxCenter + cw, 0.02, wzCenter + cd),
          project(wxCenter + cw, ch, wzCenter + cd),
          project(wxCenter - cw, ch, wzCenter + cd),
        ]
        drawQuad(cf, car.color)
      }

      // Collect buildings + hit polygons for painter's sort
      interface RenderItem {
        day: GitHubDay
        depth: number
        hitPolys: { x: number; y: number }[][]
        draw: () => void
      }

      const renderItems: RenderItem[] = []
      const hitCandidates: { day: GitHubDay; depth: number; poly: { x: number; y: number }[] }[] = []

      for (const d of stats.days) {
        const wxCenter = d.week - halfW + 0.5
        const wzCenter = d.weekday - halfH + 0.5
        const centerDepth = wxCenter * sinY + wzCenter * cosY

        const wx0 = d.week - halfW + 0.11
        const wx1 = d.week - halfW + 0.89
        const wz0 = d.weekday - halfH + 0.11
        const wz1 = d.weekday - halfH + 0.89

        if (d.count <= 0) {
          // Allow hovering empty lots gently
          hitCandidates.push({
            day: d,
            depth: centerDepth,
            poly: [
              project(wx0, 0.01, wz0),
              project(wx1, 0.01, wz0),
              project(wx1, 0.01, wz1),
              project(wx0, 0.01, wz1),
            ],
          })
          continue
        }

        // Staggered easeOutCubic rise
        const delayFrac = (d.week / Math.max(1, weeks)) * 0.42
        const localT = Math.max(0, Math.min(1, (st.riseProgress - delayFrac) / 0.58))
        const eased = 1 - Math.pow(1 - localT, 3)

        const norm = Math.sqrt(d.count / maxCount)
        const baseH = 0.85 + norm * 4.4
        const isHovered = st.hoveredDate === d.date
        const bh = Math.max(0.05, baseH * eased + (isHovered ? 0.25 : 0))
        const level = getLevel(d.count, maxCount)
        const colors = getBuildingColors(level, dark)

        const p00t = project(wx0, bh, wz0)
        const p10t = project(wx1, bh, wz0)
        const p11t = project(wx1, bh, wz1)
        const p01t = project(wx0, bh, wz1)

        const p00b = project(wx0, 0, wz0)
        const p10b = project(wx1, 0, wz0)
        const p11b = project(wx1, 0, wz1)
        const p01b = project(wx0, 0, wz1)

        const faces = [
          { nx: 0, nz: -1, pts: [p00t, p10t, p10b, p00b], color: colors.sideA, w0: [wx0, wz0], w1: [wx1, wz0] },
          { nx: 0, nz: 1, pts: [p11t, p01t, p01b, p11b], color: colors.sideA, w0: [wx1, wz1], w1: [wx0, wz1] },
          { nx: 1, nz: 0, pts: [p10t, p11t, p11b, p10b], color: colors.sideB, w0: [wx1, wz0], w1: [wx1, wz1] },
          { nx: -1, nz: 0, pts: [p01t, p00t, p00b, p01b], color: colors.sideB, w0: [wx0, wz1], w1: [wx0, wz0] },
        ]
        const visibleFaces = faces.filter((f) => f.nx * sinY + f.nz * cosY > 0)
        const roofPts = [p00t, p10t, p11t, p01t]

        // Hit polygons (roof + visible sides)
        hitCandidates.push({ day: d, depth: centerDepth + 0.01, poly: roofPts })
        for (const vf of visibleFaces) {
          hitCandidates.push({ day: d, depth: centerDepth + 0.01, poly: vf.pts })
        }

        const outline = isHovered
          ? dark
            ? '#ffffff'
            : '#111111'
          : dark
            ? 'rgba(0,0,0,0.22)'
            : 'rgba(255,255,255,0.22)'
        const outlineW = isHovered ? 1.5 : 0.45

        renderItems.push({
          day: d,
          depth: centerDepth,
          hitPolys: [roofPts, ...visibleFaces.map((f) => f.pts)],
          draw: () => {
            for (const vf of visibleFaces) {
              drawQuad(vf.pts, vf.color, outline, outlineW)

              // Tiny isometric pixel windows on taller buildings
              const floors = Math.floor(bh * 1.1)
              if (floors >= 2) {
                const winCols = 2
                ctx.fillStyle = colors.win
                for (let f = 0; f < Math.min(floors, 5); f++) {
                  const wyA = 0.25 + f * ((bh - 0.35) / Math.min(floors, 5))
                  const wyB = wyA + Math.min(0.24, bh * 0.09)
                  for (let c = 0; c < winCols; c++) {
                    const t0 = 0.2 + c * 0.36
                    const t1 = t0 + 0.22
                    const ax = vf.w0[0] + (vf.w1[0] - vf.w0[0]) * t0
                    const az = vf.w0[1] + (vf.w1[1] - vf.w0[1]) * t0
                    const bx = vf.w0[0] + (vf.w1[0] - vf.w0[0]) * t1
                    const bz = vf.w0[1] + (vf.w1[1] - vf.w0[1]) * t1
                    const wp = [
                      project(ax, wyB, az),
                      project(bx, wyB, bz),
                      project(bx, wyA, bz),
                      project(ax, wyA, az),
                    ]
                    ctx.beginPath()
                    ctx.moveTo(wp[0].x, wp[0].y)
                    ctx.lineTo(wp[1].x, wp[1].y)
                    ctx.lineTo(wp[2].x, wp[2].y)
                    ctx.lineTo(wp[3].x, wp[3].y)
                    ctx.closePath()
                    ctx.fill()
                  }
                }
              }
            }

            // Roof face
            drawQuad(roofPts, colors.top, outline, outlineW)
          },
        })
      }

      // Sort back-to-front by rotated depth
      renderItems.sort((a, b) => a.depth - b.depth)
      for (const item of renderItems) item.draw()

      // Month labels along the front-most side edge
      const showSouth = cosY >= 0
      const labelZ = showSouth ? z1 + 0.52 : z0 - 0.52
      ctx.font = `500 ${Math.max(10, Math.min(12, unit * 0.85)).toFixed(1)}px Fustat, system-ui, sans-serif`
      ctx.fillStyle = dark ? '#8c8c8c' : '#6b6b6b'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      for (const m of monthLabels) {
        const lp = project(m.week - halfW + 0.5, -slabThick * 0.35, labelZ)
        ctx.fillText(m.label, lp.x, lp.y)
      }

      // Pointer hit test (reverse depth order so front buildings win)
      if (!st.isDragging && st.pointerX >= 0) {
        hitCandidates.sort((a, b) => b.depth - a.depth)
        let matched: GitHubDay | null = null
        for (const cand of hitCandidates) {
          if (pointInPolygon(st.pointerX, st.pointerY, cand.poly)) {
            matched = cand.day
            break
          }
        }
        const nextDate = matched?.date ?? null
        if (nextDate !== st.hoveredDate) {
          st.hoveredDate = nextDate
          if (matched) {
            setHoverInfo({
              day: matched,
              x: st.pointerX,
              y: st.pointerY,
              width,
            })
          } else {
            setHoverInfo(null)
          }
        } else if (matched) {
          setHoverInfo({
            day: matched,
            x: st.pointerX,
            y: st.pointerY,
            width,
          })
        }
      }

      rafId = window.requestAnimationFrame(render)
    }

    rafId = window.requestAnimationFrame(render)

    // Pointer interaction handlers
    const onPointerDown = (e: PointerEvent) => {
      stateRef.current.isDragging = true
      stateRef.current.lastPointerX = e.clientX
      stateRef.current.yawVel = 0
      canvas.setPointerCapture(e.pointerId)
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      stateRef.current.pointerX = e.clientX - rect.left
      stateRef.current.pointerY = e.clientY - rect.top
      if (stateRef.current.isDragging) {
        const dx = e.clientX - stateRef.current.lastPointerX
        stateRef.current.lastPointerX = e.clientX
        const deltaYaw = dx * 0.008
        stateRef.current.yaw += deltaYaw
        stateRef.current.yawVel = deltaYaw
      }
    }

    const onPointerUp = (e: PointerEvent) => {
      stateRef.current.isDragging = false
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId)
      }
    }

    const onPointerLeave = () => {
      stateRef.current.pointerX = -9999
      stateRef.current.pointerY = -9999
      stateRef.current.hoveredDate = null
      setHoverInfo(null)
    }

    canvas.addEventListener('pointerdown', onPointerDown)
    canvas.addEventListener('pointermove', onPointerMove)
    canvas.addEventListener('pointerup', onPointerUp)
    canvas.addEventListener('pointercancel', onPointerUp)
    canvas.addEventListener('pointerleave', onPointerLeave)

    return () => {
      window.cancelAnimationFrame(rafId)
      ro.disconnect()
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('pointercancel', onPointerUp)
      canvas.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [stats])

  return (
    <section
      id="github"
      ref={sectionRef}
      aria-labelledby="about-github-heading"
    >
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="eyebrow">GitHub</p>
            <h2 id="about-github-heading" className="mt-2 h2-section">
              My year in code
            </h2>
          </div>

          <a
            href={stats.profileUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[var(--ink)] hover:opacity-75 transition-opacity group shrink-0"
          >
            <span>See my GitHub</span>
            <ArrowRight
              size={15}
              strokeWidth={1.9}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Interactive 3D Isometric Contribution City */}
        <div
          ref={containerRef}
          className="relative mt-6 w-full select-none"
        >
          <canvas
            ref={canvasRef}
            className="w-full block cursor-grab active:cursor-grabbing"
            style={{ touchAction: 'pan-y' }}
            role="img"
            aria-label={`Interactive 3D isometric GitHub contribution city for ${stats.username} showing ${stats.totalContributions} contributions across ${stats.activeDays} active days.`}
          />

          {hoverInfo && (
            <div
              className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-[calc(100%+12px)] rounded-full px-3 py-1.5 text-[12.5px] leading-none font-medium whitespace-nowrap border border-white/15"
              style={{
                left: Math.max(84, Math.min(hoverInfo.x, hoverInfo.width - 84)),
                top: Math.max(32, hoverInfo.y),
                backgroundColor: 'var(--ink)',
                color: 'var(--ink-fg)',
                boxShadow: 'var(--sh)',
              }}
            >
              <span>{formatReadableDate(hoverInfo.day.date)}</span>
              <span className="opacity-55 mx-1.5">·</span>
              <span>
                {hoverInfo.day.count}{' '}
                {hoverInfo.day.count === 1 ? 'contribution' : 'contributions'}
              </span>
            </div>
          )}
        </div>

        <p className="mt-2 text-center text-[14px] text-[var(--t2)]">
          Drag to turn it. Point at a building to see the day
        </p>

        {/* 4-Metric Summary matching reference screenshot */}
        <div className="mt-8 pt-6 border-t border-[var(--ln)] grid grid-cols-2 sm:grid-cols-4 gap-6">
          <div>
            <p className="text-[13.5px] text-[var(--t2)]">Contributions</p>
            <p className="mt-1 text-[24px] leading-[30px] font-medium tracking-[-0.02em] text-[var(--ink)] tabular-nums">
              {stats.totalContributions.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-[13.5px] text-[var(--t2)]">Active days</p>
            <p className="mt-1 text-[24px] leading-[30px] font-medium tracking-[-0.02em] text-[var(--ink)] tabular-nums">
              {stats.activeDays.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-[13.5px] text-[var(--t2)]">Longest streak</p>
            <p className="mt-1 text-[24px] leading-[30px] font-medium tracking-[-0.02em] text-[var(--ink)] tabular-nums">
              {stats.longestStreak}{' '}
              {stats.longestStreak === 1 ? 'day' : 'days'}
            </p>
          </div>
          <div>
            <p className="text-[13.5px] text-[var(--t2)]">Most in one day</p>
            <p className="mt-1 text-[24px] leading-[30px] font-medium tracking-[-0.02em] text-[var(--ink)] tabular-nums">
              {stats.mostInOneDay.toLocaleString()}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
