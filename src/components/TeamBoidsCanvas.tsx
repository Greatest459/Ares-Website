import { useEffect, useRef, type MutableRefObject } from 'react'

export interface BoidsPointerState {
  x: number
  y: number
  active: boolean
}

interface TeamBoidsCanvasProps {
  paused: boolean
  reducedMotion: boolean
  pointerRef: MutableRefObject<BoidsPointerState>
}

interface Boid {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  alpha: number
  maxSpeed: number
  wingPhase: number
  wanderPhase: number
  /** Subtle warm gold-to-amber luminance tint within the single unified flock */
  warmth: number
}

function hash01(seed: number): number {
  const s = Math.sin(seed * 127.1 + 311.7) * 43758.5453123
  return s - Math.floor(s)
}

/**
 * Seeds all birds evenly across the entire section with gentle organic initial heading patches
 * so they begin loosely distributed and naturally split into airy sub-groups when idle.
 */
function createBoids(count: number, width: number, height: number): Boid[] {
  const boids: Boid[] = []

  // Use a jittered grid so initial birds never start overlapping each other
  const aspect = Math.max(0.3, width / Math.max(1, height))
  const cols = Math.max(4, Math.round(Math.sqrt(count * aspect)))
  const rows = Math.max(4, Math.ceil(count / cols))
  const cellW = (width - 48) / cols
  const cellH = (height - 48) / rows

  for (let i = 0; i < count; i++) {
    const r1 = hash01(i * 3.17 + 1.1)
    const r2 = hash01(i * 7.43 + 4.9)
    const r3 = hash01(i * 11.29 + 8.3)
    const r4 = hash01(i * 15.91 + 2.7)

    const gx = i % cols
    const gy = Math.floor(i / cols)
    const x = Math.max(
      24,
      Math.min(width - 24, 24 + (gx + 0.15 + r1 * 0.7) * cellW)
    )
    const y = Math.max(
      24,
      Math.min(height - 24, 24 + (gy + 0.15 + r2 * 0.7) * cellH)
    )

    // Smooth regional initial flow field so loose natural sub-groups emerge right away
    const heading =
      Math.sin(x * 0.0045) * 2.2 +
      Math.cos(y * 0.004) * 2.2 +
      (r3 - 0.5) * 0.9
    const maxSpeed = 165 + r4 * 60
    const speed = maxSpeed * (0.68 + r3 * 0.22)

    boids.push({
      x,
      y,
      vx: Math.cos(heading) * speed,
      vy: Math.sin(heading) * speed,
      size: 3.8 + r3 * 2.5,
      alpha: 0.44 + r4 * 0.4,
      maxSpeed,
      wingPhase: r1 * Math.PI * 2,
      wanderPhase: r2 * Math.PI * 2,
      warmth: r4,
    })
  }
  return boids
}

export function TeamBoidsCanvas({
  paused,
  reducedMotion,
  pointerRef,
}: TeamBoidsCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const pausedRef = useRef(paused)
  const reducedRef = useRef(reducedMotion)

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    reducedRef.current = reducedMotion
  }, [reducedMotion])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = 1
    let boids: Boid[] = []
    let rafId: number | null = null
    let lastTimestamp = 0
    let simTime = 0
    let isInViewport = true

    // Smoothly damped cursor coordinate & engagement blend [0 = idle, 1 = active]
    let cursorX = 0
    let cursorY = 0
    let cursorStrength = 0

    // Uniform spatial hash grid for fast O(N) neighbor queries across 720+ birds
    const CELL_SIZE = 72
    const buckets = new Map<number, number[]>()

    const getDesiredCount = (w: number) => {
      if (w < 640) return 280
      if (w < 1024) return 460
      return 720
    }

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      const nextW = Math.max(1, Math.round(rect.width))
      const nextH = Math.max(1, Math.round(rect.height))
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)

      const sizeChangedSignificantly =
        width === 0 ||
        Math.abs(nextW - width) > 40 ||
        Math.abs(nextH - height) > 80

      width = nextW
      height = nextH
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`

      const targetCount = getDesiredCount(width)
      if (boids.length === 0 || Math.abs(boids.length - targetCount) > 50) {
        boids = createBoids(targetCount, width, height)
      } else if (sizeChangedSignificantly) {
        for (let i = 0; i < boids.length; i++) {
          boids[i].x = Math.max(20, Math.min(width - 20, boids[i].x))
          boids[i].y = Math.max(20, Math.min(height - 20, boids[i].y))
        }
      }
    }

    const stepSimulation = (dt: number) => {
      const n = boids.length
      if (n === 0 || width <= 0 || height <= 0) return

      const target = pointerRef.current
      const followRate = 1 - Math.exp(-dt * 11)
      if (target.active) {
        if (cursorStrength < 0.02) {
          cursorX = target.x
          cursorY = target.y
        } else {
          cursorX += (target.x - cursorX) * followRate
          cursorY += (target.y - cursorY) * followRate
        }
        cursorStrength += (1 - cursorStrength) * (1 - Math.exp(-dt * 6.5))
      } else {
        cursorStrength += (0 - cursorStrength) * (1 - Math.exp(-dt * 3.2))
      }

      // Dynamic perception & personal-space separation:
      // - Idle: local perception (56px) + gentle cohesion -> naturally loose, dispersed sub-groups
      // - Hovering: wider alignment (70px) + generous personal-space separation (44px) -> zero clumping/collisions
      const perceptionRadius = 56 + cursorStrength * 14
      const perceptionSq = perceptionRadius * perceptionRadius
      const separationRadius = 35 + cursorStrength * 11
      const separationSq = separationRadius * separationRadius
      const hardBufferDist = 22 + cursorStrength * 7

      // Build uniform spatial hash grid
      buckets.clear()
      const cols = Math.max(1, Math.ceil(width / CELL_SIZE))
      for (let i = 0; i < n; i++) {
        const b = boids[i]
        const cx = Math.max(0, Math.min(cols - 1, (b.x / CELL_SIZE) | 0))
        const cy = Math.max(0, (b.y / CELL_SIZE) | 0)
        const key = cy * cols + cx
        let arr = buckets.get(key)
        if (!arr) {
          arr = []
          buckets.set(key, arr)
        }
        arr.push(i)
      }

      const margin = 44
      const maxForce = 520

      // Cohesion stays gentle when idle (so sub-groups stay airy & split up) and softens near cursor to prevent crowding
      const baseCohWeight = 0.42 - cursorStrength * 0.22
      const baseAlignWeight = 1.25 + cursorStrength * 0.35

      for (let i = 0; i < n; i++) {
        const b = boids[i]
        const cx = Math.max(0, Math.min(cols - 1, (b.x / CELL_SIZE) | 0))
        const cy = Math.max(0, (b.y / CELL_SIZE) | 0)

        let alignX = 0
        let alignY = 0
        let cohX = 0
        let cohY = 0
        let neighborCount = 0

        let sepX = 0
        let sepY = 0
        let sepCount = 0

        // Single unified Boids group: evaluate every neighbor equally
        for (let oy = -1; oy <= 1; oy++) {
          const ny = cy + oy
          if (ny < 0) continue
          const rowBase = ny * cols
          for (let ox = -1; ox <= 1; ox++) {
            const nx = cx + ox
            if (nx < 0 || nx >= cols) continue
            const cell = buckets.get(rowBase + nx)
            if (!cell) continue

            for (let k = 0; k < cell.length; k++) {
              const j = cell[k]
              if (j === i) continue
              const other = boids[j]
              const dx = other.x - b.x
              const dy = other.y - b.y
              const distSq = dx * dx + dy * dy
              if (distSq <= 0.001 || distSq > perceptionSq) continue

              alignX += other.vx
              alignY += other.vy
              cohX += other.x
              cohY += other.y
              neighborCount++

              if (distSq < separationSq) {
                const dist = Math.sqrt(distSq)
                // Smoothly increasing personal-space pushback, plus strong anti-collision guard inside hardBufferDist
                const proximity = 1 - dist / separationRadius
                const extraGuard =
                  dist < hardBufferDist
                    ? 1 + ((hardBufferDist - dist) / hardBufferDist) * 2.4
                    : 1
                const push = (proximity * extraGuard) / dist
                sepX -= dx * push
                sepY -= dy * push
                sepCount++
              }
            }
          }
        }

        let ax = 0
        let ay = 0

        if (neighborCount > 0) {
          ax += (alignX / neighborCount - b.vx) * baseAlignWeight
          ay += (alignY / neighborCount - b.vy) * baseAlignWeight

          ax += (cohX / neighborCount - b.x) * baseCohWeight
          ay += (cohY / neighborCount - b.y) * baseCohWeight
        }

        if (sepCount > 0) {
          // Generous separation force keeps every bird spaced cleanly even in dense cursor swarms
          const sepGain = 480 + cursorStrength * 260
          ax += (sepX / sepCount) * sepGain
          ay += (sepY / sepCount) * sepGain
        }

        // Gentle wandering turbulence when cursor is inactive so loose sub-groups naturally split, weave, and spread out
        if (cursorStrength < 0.95) {
          const idleMix = 1 - cursorStrength
          const driftAngle =
            Math.sin(simTime * 0.42 + b.x * 0.0038 + b.wanderPhase) * 1.4 +
            Math.cos(simTime * 0.36 + b.y * 0.0038) * 1.4
          ax += Math.cos(driftAngle) * 52 * idleMix
          ay += Math.sin(driftAngle) * 52 * idleMix
        }

        // Unified cursor following with spacious equilibrium shell so birds flow around cursor without colliding
        if (cursorStrength > 0.01) {
          const dxC = cursorX - b.x
          const dyC = cursorY - b.y
          const distC = Math.hypot(dxC, dyC) || 1
          const ux = dxC / distC
          const uy = dyC / distC

          // Preferred spacious orbital band around the cursor (inner cushion prevents piling onto a single pixel)
          const innerCushion = 115
          const outerPullRadius = 260

          if (distC > outerPullRadius) {
            // Smooth attraction from across the section
            const pull = Math.min(340, 155 + (distC - outerPullRadius) * 0.28)
            ax += ux * pull * cursorStrength
            ay += uy * pull * cursorStrength
          } else if (distC > innerCushion) {
            // Inside the spacious orbital zone: gentle inward hold + graceful tangential stream
            const t = (distC - innerCushion) / (outerPullRadius - innerCushion)
            ax += ux * (155 * t) * cursorStrength
            ay += uy * (155 * t) * cursorStrength
            ax += -uy * 130 * cursorStrength
            ay += ux * 130 * cursorStrength
          } else {
            // Too close to cursor center: softly push outward + swirl tangentially to keep birds well-spaced
            const repel = (1 - distC / innerCushion) * 260
            ax -= ux * repel * cursorStrength
            ay -= uy * repel * cursorStrength
            ax += -uy * 155 * cursorStrength
            ay += ux * 155 * cursorStrength
          }
        }

        // Smooth boundary turn-back inside section edges
        if (b.x < margin) ax += ((margin - b.x) / margin) * 380
        else if (b.x > width - margin)
          ax -= ((b.x - (width - margin)) / margin) * 380

        if (b.y < margin) ay += ((margin - b.y) / margin) * 380
        else if (b.y > height - margin)
          ay -= ((b.y - (height - margin)) / margin) * 380

        const forceMag = Math.hypot(ax, ay)
        if (forceMag > maxForce) {
          const s = maxForce / forceMag
          ax *= s
          ay *= s
        }

        b.vx += ax * dt
        b.vy += ay * dt

        const speed = Math.hypot(b.vx, b.vy) || 1
        const minSpeed = b.maxSpeed * 0.55
        const topSpeed = b.maxSpeed * (1 + cursorStrength * 0.38)
        if (speed > topSpeed) {
          const s = topSpeed / speed
          b.vx *= s
          b.vy *= s
        } else if (speed < minSpeed) {
          const s = minSpeed / speed
          b.vx *= s
          b.vy *= s
        }

        b.x += b.vx * dt
        b.y += b.vy * dt
        b.wingPhase += dt * (7.5 + (speed / b.maxSpeed) * 4.5)
      }
    }

    const drawFrame = () => {
      if (width <= 0 || height <= 0) return

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      // Subtle warm ember aura around active cursor
      if (cursorStrength > 0.02) {
        const auraR = 210
        const aura = ctx.createRadialGradient(
          cursorX,
          cursorY,
          0,
          cursorX,
          cursorY,
          auraR
        )
        aura.addColorStop(
          0,
          `rgba(255, 138, 48, ${(0.11 * cursorStrength).toFixed(3)})`
        )
        aura.addColorStop(
          0.55,
          `rgba(255, 51, 34, ${(0.04 * cursorStrength).toFixed(3)})`
        )
        aura.addColorStop(1, 'rgba(17, 13, 12, 0)')
        ctx.fillStyle = aura
        ctx.beginPath()
        ctx.arc(cursorX, cursorY, auraR, 0, Math.PI * 2)
        ctx.fill()
      }

      // Draw unified single-flock aerodynamic swept-wing birds in warm ARES gold-amber tones
      for (let i = 0; i < boids.length; i++) {
        const b = boids[i]
        // Unified warm golden-orange bird palette (natural subtle tonal variation, single species)
        const r = 255
        const g = Math.round(138 + b.warmth * 78)
        const bl = Math.round(28 + b.warmth * 42)

        const speed = Math.hypot(b.vx, b.vy) || 1
        const ux = b.vx / speed
        const uy = b.vy / speed
        const nx = -uy
        const ny = ux

        const len = b.size * 1.48
        const wingSweep = 0.72 + 0.28 * Math.sin(b.wingPhase)
        const wingSpan = b.size * 1.1 * wingSweep

        // Subtle slipstream wake
        const tailX = b.x - ux * (len * 2.2)
        const tailY = b.y - uy * (len * 2.2)
        ctx.strokeStyle = `rgba(${r}, ${g}, ${bl}, ${(b.alpha * 0.28).toFixed(3)})`
        ctx.lineWidth = Math.max(0.75, b.size * 0.2)
        ctx.beginPath()
        ctx.moveTo(b.x - ux * (len * 0.3), b.y - uy * (len * 0.3))
        ctx.lineTo(tailX, tailY)
        ctx.stroke()

        // Aerodynamic swept-wing bird dart
        const noseX = b.x + ux * len
        const noseY = b.y + uy * len
        const leftX = b.x - ux * (len * 0.55) + nx * wingSpan
        const leftY = b.y - uy * (len * 0.55) + ny * wingSpan
        const notchX = b.x - ux * (len * 0.2)
        const notchY = b.y - uy * (len * 0.2)
        const rightX = b.x - ux * (len * 0.55) - nx * wingSpan
        const rightY = b.y - uy * (len * 0.55) - ny * wingSpan

        ctx.fillStyle = `rgba(${r}, ${g}, ${bl}, ${b.alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.moveTo(noseX, noseY)
        ctx.lineTo(leftX, leftY)
        ctx.lineTo(notchX, notchY)
        ctx.lineTo(rightX, rightY)
        ctx.closePath()
        ctx.fill()
      }

      // Soft top & bottom fade into section borders
      const topFade = ctx.createLinearGradient(0, 0, 0, 44)
      topFade.addColorStop(0, 'rgba(17, 13, 12, 0.85)')
      topFade.addColorStop(1, 'rgba(17, 13, 12, 0)')
      ctx.fillStyle = topFade
      ctx.fillRect(0, 0, width, 44)

      const bottomFade = ctx.createLinearGradient(0, height - 44, 0, height)
      bottomFade.addColorStop(0, 'rgba(17, 13, 12, 0)')
      bottomFade.addColorStop(1, 'rgba(17, 13, 12, 0.85)')
      ctx.fillStyle = bottomFade
      ctx.fillRect(0, height - 44, width, 44)
    }

    const tick = (timestamp: number) => {
      if (lastTimestamp === 0) lastTimestamp = timestamp
      const dt = Math.min(0.04, Math.max(0.001, (timestamp - lastTimestamp) / 1000))
      lastTimestamp = timestamp

      if (
        !pausedRef.current &&
        !reducedRef.current &&
        isInViewport &&
        !document.hidden
      ) {
        simTime += dt
        stepSimulation(dt)
        drawFrame()
      }

      if (!reducedRef.current) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    resize()
    // Warm up 26 steps so loose organic sub-groups naturally form across the whole section on first paint
    for (let w = 0; w < 26; w++) {
      simTime += 0.032
      stepSimulation(0.032)
    }
    drawFrame()

    const resizeObserver = new ResizeObserver(() => {
      resize()
      drawFrame()
    })
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement)
    }

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isInViewport = entries[0]?.isIntersecting ?? true
        if (isInViewport) {
          lastTimestamp = 0
          drawFrame()
        }
      },
      { threshold: 0.01 }
    )
    visibilityObserver.observe(canvas)

    const onVisibilityChange = () => {
      if (!document.hidden) {
        lastTimestamp = 0
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick)
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [reducedMotion, pointerRef])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  )
}
