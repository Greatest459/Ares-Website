import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  ROBOT_SUBSYSTEMS,
  type SubsystemTone,
} from '../data/robotSubsystems'

interface ArrowGeometry {
  id: string
  tone: SubsystemTone
  path: string
  reversePath: string
  endX: number
  endY: number
  startX: number
  startY: number
  delaySec: number
}

function getToneStroke(tone: SubsystemTone): string {
  switch (tone) {
    case 'red':
      return 'var(--ares-red)'
    case 'orange':
      return 'var(--ares-orange)'
    case 'gold':
      return 'var(--ares-gold)'
  }
}

export function OurRobotSection() {
  const stageRef = useRef<HTMLDivElement | null>(null)
  const imageRef = useRef<HTMLImageElement | null>(null)
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const [stageSize, setStageSize] = useState({ width: 0, height: 0 })
  const [arrows, setArrows] = useState<ArrowGeometry[]>([])

  const leftSubsystems = ROBOT_SUBSYSTEMS.filter((s) => s.side === 'left').sort(
    (a, b) => a.slot - b.slot
  )
  const rightSubsystems = ROBOT_SUBSYSTEMS.filter(
    (s) => s.side === 'right'
  ).sort((a, b) => a.slot - b.slot)

  const measureArrows = useCallback(() => {
    const stageEl = stageRef.current
    const imgEl = imageRef.current
    if (!stageEl || !imgEl) return

    const stageRect = stageEl.getBoundingClientRect()
    const imgRect = imgEl.getBoundingClientRect()
    if (stageRect.width === 0 || imgRect.width === 0) return

    setStageSize({ width: stageRect.width, height: stageRect.height })

    const computed: ArrowGeometry[] = []

    ROBOT_SUBSYSTEMS.forEach((sub, idx) => {
      const cardEl = cardRefs.current[sub.id]
      if (!cardEl) return

      const cardRect = cardEl.getBoundingClientRect()
      const startX =
        sub.side === 'left'
          ? cardRect.right - stageRect.left
          : cardRect.left - stageRect.left
      const startY = cardRect.top - stageRect.top + cardRect.height / 2

      const endX =
        imgRect.left - stageRect.left + (sub.targetX / 100) * imgRect.width
      const endY =
        imgRect.top - stageRect.top + (sub.targetY / 100) * imgRect.height

      const elbowOffset = sub.side === 'left' ? 30 : -30
      const elbowX = startX + elbowOffset

      const dx = endX - elbowX
      const dy = endY - startY
      const segLen = Math.hypot(dx, dy) || 1
      const tipX = endX - (dx / segLen) * 13
      const tipY = endY - (dy / segLen) * 13

      const path = `M ${startX.toFixed(1)} ${startY.toFixed(1)} L ${elbowX.toFixed(1)} ${startY.toFixed(1)} L ${tipX.toFixed(1)} ${tipY.toFixed(1)}`
      const reversePath = `M ${tipX.toFixed(1)} ${tipY.toFixed(1)} L ${elbowX.toFixed(1)} ${startY.toFixed(1)} L ${startX.toFixed(1)} ${startY.toFixed(1)}`

      computed.push({
        id: sub.id,
        tone: sub.tone,
        path,
        reversePath,
        startX,
        startY,
        endX,
        endY,
        delaySec: idx * 0.55,
      })
    })

    setArrows(computed)
  }, [])

  useLayoutEffect(() => {
    measureArrows()

    const observer = new ResizeObserver(() => {
      measureArrows()
    })

    if (stageRef.current) observer.observe(stageRef.current)
    if (imageRef.current) observer.observe(imageRef.current)
    window.addEventListener('resize', measureArrows)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measureArrows)
    }
  }, [measureArrows])

  // Re-align arrow anchors once Dalek Pinpoint custom font finishes loading
  useEffect(() => {
    let active = true
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => {
        if (active) measureArrows()
      })
    }
    return () => {
      active = false
    }
  }, [measureArrows])

  return (
    <section
      id="our-robot"
      aria-labelledby="our-robot-heading"
      className="cyber-grid-bg scroll-mt-[68px] border-b border-[var(--border-subtle)] bg-[var(--bg-void)] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-10 border-b border-[var(--border-subtle)] pb-6 sm:mb-12">
          <h2
            id="our-robot-heading"
            className="font-greek text-3xl font-bold tracking-[0.04em] text-[var(--ink-primary)] sm:text-5xl"
          >
            Our Robot
          </h2>
        </div>

        {/* DESKTOP CYBER SCHEMATIC (lg+) — Non-selectable permanent arrows & polished hardware reticles */}
        <div
          ref={stageRef}
          className="relative hidden lg:grid lg:grid-cols-[280px_minmax(0,1fr)_280px] lg:items-center lg:gap-8 xl:grid-cols-[315px_minmax(0,1fr)_315px] xl:gap-10"
        >
          {/* Left Callout Column */}
          <div className="relative z-20 flex flex-col gap-6">
            {leftSubsystems.map((sub) => (
              <div
                key={sub.id}
                ref={(el) => {
                  cardRefs.current[sub.id] = el
                }}
                className="cyber-chamfer-sm relative min-w-0 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 text-left shadow-[var(--shadow-plate)]"
                style={{
                  borderTopWidth: '2px',
                  borderTopColor: getToneStroke(sub.tone),
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-greek min-w-0 break-words text-base font-bold leading-snug text-[var(--ink-primary)]">
                    {sub.name}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0"
                    style={{ backgroundColor: getToneStroke(sub.tone) }}
                  />
                </div>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-[var(--ink-secondary)]">
                  {sub.summary}
                </p>
              </div>
            ))}
          </div>

          {/* Center Robot Photograph inside clean cyber reticle frame */}
          <div className="relative z-10 mx-auto w-full max-w-[540px] py-4">
            <div className="reticle-frame relative border border-[var(--border-gold)] bg-[var(--bg-surface)] p-2.5 shadow-[var(--shadow-plate)]">
              <div className="relative overflow-hidden bg-[#0A0807]">
                <img
                  ref={imageRef}
                  src="/images/robot.png"
                  alt="FTC ARES 23438 competition robot showing front gear-driven intake, orange elastic band transfer bed, dual-wheel flywheel shooter, vertical REV hubs, and goBILDA Mecanum wheels"
                  onLoad={measureArrows}
                  className="aspect-[1170/1197] w-full object-cover"
                  width={1170}
                  height={1197}
                />

                {/* Static 4-point crosshair target reticles anchored directly on robot hardware */}
                {ROBOT_SUBSYSTEMS.map((sub) => {
                  const stroke = getToneStroke(sub.tone)
                  return (
                    <span
                      key={`pin-${sub.id}`}
                      aria-hidden="true"
                      style={{
                        left: `${sub.targetX}%`,
                        top: `${sub.targetY}%`,
                      }}
                      className="pointer-events-none absolute z-30 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                    >
                      <svg viewBox="0 0 28 28" className="h-7 w-7">
                        <circle
                          cx="14"
                          cy="14"
                          r="9"
                          fill="rgba(7, 6, 6, 0.82)"
                          stroke={stroke}
                          strokeWidth="1.75"
                        />
                        <circle cx="14" cy="14" r="3.2" fill={stroke} />
                        <line
                          x1="14"
                          y1="1"
                          x2="14"
                          y2="5"
                          stroke={stroke}
                          strokeWidth="1.5"
                        />
                        <line
                          x1="14"
                          y1="23"
                          x2="14"
                          y2="27"
                          stroke={stroke}
                          strokeWidth="1.5"
                        />
                        <line
                          x1="1"
                          y1="14"
                          x2="5"
                          y2="14"
                          stroke={stroke}
                          strokeWidth="1.5"
                        />
                        <line
                          x1="23"
                          y1="14"
                          x2="27"
                          y2="14"
                          stroke={stroke}
                          strokeWidth="1.5"
                        />
                      </svg>
                    </span>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right Callout Column */}
          <div className="relative z-20 flex flex-col gap-12">
            {rightSubsystems.map((sub) => (
              <div
                key={sub.id}
                ref={(el) => {
                  cardRefs.current[sub.id] = el
                }}
                className="cyber-chamfer-sm relative min-w-0 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 text-left shadow-[var(--shadow-plate)]"
                style={{
                  borderTopWidth: '2px',
                  borderTopColor: getToneStroke(sub.tone),
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-greek min-w-0 break-words text-base font-bold leading-snug text-[var(--ink-primary)]">
                    {sub.name}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0"
                    style={{ backgroundColor: getToneStroke(sub.tone) }}
                  />
                </div>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-[var(--ink-secondary)]">
                  {sub.summary}
                </p>
              </div>
            ))}
          </div>

          {/* Permanent SVG Arrow Overlay with subtle ambient signal beads */}
          {stageSize.width > 0 && stageSize.height > 0 && (
            <svg
              aria-hidden="true"
              width={stageSize.width}
              height={stageSize.height}
              viewBox={`0 0 ${stageSize.width} ${stageSize.height}`}
              className="pointer-events-none absolute inset-0 z-20 overflow-visible"
            >
              <defs>
                {(['red', 'orange', 'gold'] as const).map((tone) => (
                  <marker
                    key={tone}
                    id={`ares-arrow-${tone}`}
                    viewBox="0 0 12 12"
                    refX="10"
                    refY="6"
                    markerWidth="8.5"
                    markerHeight="8.5"
                    orient="auto-start-reverse"
                  >
                    <path
                      d="M 1 1.5 L 11 6 L 1 10.5 L 3.4 6 Z"
                      fill={getToneStroke(tone)}
                    />
                  </marker>
                ))}
              </defs>

              {arrows.map((arrow) => (
                <g key={arrow.id}>
                  <path
                    d={arrow.path}
                    fill="none"
                    stroke="#070606"
                    strokeOpacity="0.86"
                    strokeWidth={5.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d={arrow.path}
                    fill="none"
                    stroke={getToneStroke(arrow.tone)}
                    strokeWidth={2.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    markerEnd={`url(#ares-arrow-${arrow.tone})`}
                  />
                  <path
                    d={arrow.reversePath}
                    fill="none"
                    stroke="#FFFDF8"
                    strokeOpacity="0.72"
                    strokeWidth={2}
                    strokeLinecap="round"
                    className="cyber-arrow-pulse"
                    style={{ animationDelay: `${arrow.delaySec}s` }}
                  />
                  <circle
                    cx={arrow.startX}
                    cy={arrow.startY}
                    r={4}
                    fill={getToneStroke(arrow.tone)}
                    stroke="#070606"
                    strokeWidth={1.5}
                  />
                </g>
              ))}
            </svg>
          )}
        </div>

        {/* MOBILE & TABLET VIEW (< lg): Static numbered hardware markers + concise callout list */}
        <div className="space-y-6 lg:hidden">
          <div className="reticle-frame relative mx-auto max-w-[560px] border border-[var(--border-gold)] bg-[var(--bg-surface)] p-2 shadow-[var(--shadow-plate)]">
            <div className="relative overflow-hidden bg-[#0A0807]">
              <img
                src="/images/robot.png"
                alt="FTC ARES 23438 competition robot with subsystem markers"
                className="aspect-[1170/1197] w-full object-cover"
                width={1170}
                height={1197}
                decoding="async"
              />

              {ROBOT_SUBSYSTEMS.map((sub, idx) => (
                <span
                  key={`mobile-pin-${sub.id}`}
                  aria-hidden="true"
                  style={{
                    left: `${sub.targetX}%`,
                    top: `${sub.targetY}%`,
                    borderColor: getToneStroke(sub.tone),
                  }}
                  className="tabular-nums pointer-events-none absolute z-10 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 bg-[#070606]/90 text-xs font-extrabold text-[#FAF3E8] shadow-lg"
                >
                  {idx + 1}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {ROBOT_SUBSYSTEMS.map((sub, idx) => (
              <div
                key={`mobile-card-${sub.id}`}
                className="cyber-chamfer-sm min-w-0 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 text-left"
                style={{
                  borderTopWidth: '2px',
                  borderTopColor: getToneStroke(sub.tone),
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-greek min-w-0 break-words text-base font-bold text-[var(--ink-primary)]">
                    <span className="tabular-nums mr-1.5 text-[var(--accent-gold-text)]">
                      {idx + 1}.
                    </span>
                    {sub.name}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0"
                    style={{ backgroundColor: getToneStroke(sub.tone) }}
                  />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {sub.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
