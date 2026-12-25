import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ROBOT_SUBSYSTEMS } from '../data/robotSubsystems'

interface LeaderArrow {
  id: string
  path: string
  startX: number
  startY: number
}

/**
 * Builds a straight leader path from the right-hand specification row directly
 * to the hardware target on the robot photograph.
 */
function buildStraightPath(
  startX: number,
  startY: number,
  endX: number,
  endY: number
): string {
  return `M ${startX.toFixed(1)} ${startY.toFixed(1)} L ${endX.toFixed(1)} ${endY.toFixed(1)}`
}

export function OurRobotSection() {
  const stageRef = useRef<HTMLDivElement | null>(null)
  const imageRef = useRef<HTMLImageElement | null>(null)
  const listRef = useRef<HTMLOListElement | null>(null)
  const anchorRefs = useRef<Record<string, HTMLSpanElement | null>>({})

  const [stageSize, setStageSize] = useState({ width: 0, height: 0 })
  const [arrows, setArrows] = useState<LeaderArrow[]>([])

  const measureArrows = useCallback(() => {
    const stageEl = stageRef.current
    const imgEl = imageRef.current
    const listEl = listRef.current
    if (!stageEl || !imgEl || !listEl) return

    const stageRect = stageEl.getBoundingClientRect()
    const imgRect = imgEl.getBoundingClientRect()
    const listRect = listEl.getBoundingClientRect()
    if (stageRect.width === 0 || imgRect.width === 0) return

    setStageSize({ width: stageRect.width, height: stageRect.height })

    const computed: LeaderArrow[] = []

    ROBOT_SUBSYSTEMS.forEach((sub) => {
      const anchorEl = anchorRefs.current[sub.id]
      if (!anchorEl) return

      const anchorRect = anchorEl.getBoundingClientRect()
      const startX = listRect.left - stageRect.left - 12
      const startY =
        anchorRect.top - stageRect.top + anchorRect.height / 2

      const endX =
        imgRect.left - stageRect.left + (sub.targetX / 100) * imgRect.width
      const endY =
        imgRect.top - stageRect.top + (sub.targetY / 100) * imgRect.height

      computed.push({
        id: sub.id,
        path: buildStraightPath(startX, startY, endX, endY),
        startX,
        startY,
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
    if (listRef.current) observer.observe(listRef.current)
    window.addEventListener('resize', measureArrows)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measureArrows)
    }
  }, [measureArrows])

  // Re-align leader arrows once Dalek Pinpoint custom font finishes loading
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
      className="scroll-mt-[68px] bg-[#0A0807] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-10 border-b border-white/[0.08] pb-6 sm:mb-12">
          <h2
            id="our-robot-heading"
            className="font-greek text-3xl font-bold tracking-[0.04em] text-[#FAF3E8] sm:text-5xl"
          >
            Our Robot
          </h2>
        </div>

        {/* DESKTOP ARCHITECTURAL SCHEMATIC (lg+) — Non-selectable permanent leader arrows */}
        <div
          ref={stageRef}
          className="relative hidden lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 xl:gap-16"
        >
          {/* Left: Clean Hardware Photograph Plate */}
          <div className="relative z-10 lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.1] bg-[#14110F] p-2.5 sm:p-3">
              <div className="relative overflow-hidden rounded-xl bg-[#0A0807]">
                <img
                  ref={imageRef}
                  src="/images/robot.png"
                  alt="FTC ARES 23438 competition robot showing dual REV hubs, dual-wheel flywheel shooter, orange elastic band transfer bed, goBILDA Mecanum drivetrain, and active ground intake"
                  onLoad={measureArrows}
                  className="aspect-[1170/1197] w-full object-cover brightness-[0.96] contrast-[1.03]"
                  width={1170}
                  height={1197}
                />

                {/* Soft perimeter feather so raw floor edges blend cleanly into the plate */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl shadow-[inset_0_0_44px_rgba(10,8,7,0.52)]"
                />
              </div>
            </div>
          </div>

          {/* Right: Unboxed Hairline-Ruled Specification Column */}
          <div className="relative z-20 lg:col-span-5">
            <ol
              ref={listRef}
              className="divide-y divide-white/[0.08] border-y border-white/[0.08]"
            >
              {ROBOT_SUBSYSTEMS.map((sub, index) => (
                <li
                  key={sub.id}
                  className="flex items-center gap-4 py-5 xl:py-6"
                >
                  <span
                    ref={(el) => {
                      anchorRefs.current[sub.id] = el
                    }}
                    className="font-author w-14 shrink-0 text-right text-[4rem] font-bold leading-[0.82] tracking-[-0.03em] tabular-nums text-[#E8833A]"
                  >
                    {index + 1}.
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-greek break-words text-[17px] font-bold leading-snug tracking-[0.03em] text-[#FAF3E8] xl:text-[18px]">
                      {sub.name}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.58] text-[#B8ADA0] xl:text-[15px]">
                      {sub.summary}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Static Precision SVG Leader Arrows (zero crossing lines, zero pulsing effects) */}
          {stageSize.width > 0 && stageSize.height > 0 && (
            <svg
              aria-hidden="true"
              width={stageSize.width}
              height={stageSize.height}
              viewBox={`0 0 ${stageSize.width} ${stageSize.height}`}
              className="pointer-events-none absolute inset-0 z-20 overflow-visible"
            >
              <defs>
                <marker
                  id="ares-robot-arrow"
                  viewBox="0 0 12 12"
                  refX="9.5"
                  refY="6"
                  markerWidth="8.5"
                  markerHeight="8.5"
                  orient="auto"
                >
                  <path
                    d="M 1.5 2 L 10.5 6 L 1.5 10 L 3.6 6 Z"
                    fill="#E8833A"
                    stroke="#0A0807"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                    paintOrder="stroke"
                  />
                </marker>
              </defs>

              {arrows.map((arrow) => (
                <g key={arrow.id}>
                  {/* Subtle dark contrast backing so lines stay crisp over bright aluminum */}
                  <path
                    d={arrow.path}
                    fill="none"
                    stroke="#0A0807"
                    strokeOpacity="0.86"
                    strokeWidth={4.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d={arrow.path}
                    fill="none"
                    stroke="#E8833A"
                    strokeOpacity="0.95"
                    strokeWidth={1.75}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    markerEnd="url(#ares-robot-arrow)"
                  />
                  <circle
                    cx={arrow.startX}
                    cy={arrow.startY}
                    r={2.75}
                    fill="#E8833A"
                  />
                </g>
              ))}
            </svg>
          )}
        </div>

        {/* MOBILE & TABLET VIEW (< lg): Numbered hardware markers + hairline specification list */}
        <div className="space-y-8 lg:hidden">
          <div className="mx-auto max-w-[580px] rounded-2xl border border-white/[0.1] bg-[#14110F] p-2 sm:p-2.5">
            <div className="relative overflow-hidden rounded-xl bg-[#0A0807]">
              <img
                src="/images/robot.png"
                alt="FTC ARES 23438 competition robot with numbered subsystem markers"
                className="aspect-[1170/1197] w-full object-cover brightness-[0.96] contrast-[1.03]"
                width={1170}
                height={1197}
                decoding="async"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-xl shadow-[inset_0_0_36px_rgba(10,8,7,0.5)]"
              />

              {ROBOT_SUBSYSTEMS.map((sub, idx) => (
                <span
                  key={`mobile-pin-${sub.id}`}
                  aria-hidden="true"
                  style={{
                    left: `${sub.targetX}%`,
                    top: `${sub.targetY}%`,
                  }}
                  className="font-author tabular-nums pointer-events-none absolute z-10 flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-[#E8833A] bg-[#0A0807]/90 text-[11px] font-semibold text-[#FAF3E8]"
                >
                  {idx + 1}
                </span>
              ))}
            </div>
          </div>

          <ol className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {ROBOT_SUBSYSTEMS.map((sub, idx) => (
              <li key={`mobile-row-${sub.id}`} className="flex items-center gap-4 py-4 sm:py-5">
                <span className="font-author w-14 shrink-0 text-right text-[4rem] font-bold leading-[0.82] tracking-[-0.03em] tabular-nums text-[#E8833A]">
                  {idx + 1}.
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-greek break-words text-base font-bold leading-snug tracking-[0.03em] text-[#FAF3E8] sm:text-[17px]">
                    {sub.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-[1.6] text-[#B8ADA0] sm:text-[15px]">
                    {sub.summary}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
