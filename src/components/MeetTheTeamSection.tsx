import { Fragment, useRef, useState, type PointerEvent } from 'react'
import { useReducedMotion } from 'motion/react'
import { Pause, Play } from 'lucide-react'
import clsx from 'clsx'
import { TEAM_MEMBERS } from '../data/teamContent'
import { TeamBoidsCanvas, type BoidsPointerState } from './TeamBoidsCanvas'

function getInitials(name: string): string {
  const words = name
    .trim()
    .split(/\s+/)
    .filter((w) => !/^(jr\.?|sr\.?|ii|iii|iv)$/i.test(w))
  if (words.length === 0) return 'AR'
  const first = Array.from(words[0])[0] ?? ''
  const last =
    words.length > 1 ? (Array.from(words[words.length - 1])[0] ?? '') : ''
  return `${first}${last}`.toUpperCase()
}

export function MeetTheTeamSection() {
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({})
  const [boidsPaused, setBoidsPaused] = useState(false)
  const shouldReduceMotion = Boolean(useReducedMotion())
  const pointerRef = useRef<BoidsPointerState>({ x: 0, y: 0, active: false })

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    pointerRef.current.x = event.clientX - rect.left
    pointerRef.current.y = event.clientY - rect.top
    pointerRef.current.active = true
  }

  const handlePointerLeave = () => {
    pointerRef.current.active = false
  }

  return (
    <section
      id="meet-the-team"
      aria-labelledby="meet-the-team-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative scroll-mt-[68px] overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-20 sm:py-28 lg:py-32"
    >
      {/* Interactive Boids flocking simulation following the cursor */}
      <TeamBoidsCanvas
        paused={boidsPaused}
        reducedMotion={shouldReduceMotion}
        pointerRef={pointerRef}
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="mb-10 border-b border-[var(--border-subtle)] pb-6 sm:mb-12">
          <div className="min-w-0">
            <h2
              id="meet-the-team-heading"
              className="font-greek text-3xl font-bold tracking-[0.04em] text-[var(--ink-primary)] sm:text-5xl"
            >
              Meet the Team
            </h2>
          </div>
        </div>

        {/* 15-member sharp portrait grid (5 columns x 3 rows on large desktop) */}
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
          {TEAM_MEMBERS.map((member) => {
            const isCaptain = member.roles.includes('Captain')
            const imgFailed = Boolean(brokenImages[member.id])

            return (
              <li
                key={member.id}
                className="ares-lift-only group flex min-w-0 flex-col bg-[#070606]/86 p-2 shadow-[var(--shadow-plate)] backdrop-blur-[2px]"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[var(--bg-inset)]">
                  {imgFailed ? (
                    <div className="font-greek flex h-full w-full items-center justify-center text-2xl font-bold tracking-[0.08em] text-[var(--accent-gold-text)]">
                      {getInitials(member.name)}
                    </div>
                  ) : (
                    <img
                      src={member.image}
                      alt={`${member.name} — ${member.roles.join(' and ')}`}
                      onError={() =>
                        setBrokenImages((prev) => ({
                          ...prev,
                          [member.id]: true,
                        }))
                      }
                      className="ares-img-zoom h-full w-full object-cover object-top"
                      width={245}
                      height={332}
                      decoding="async"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgba(7,6,6,0.28),inset_0_-18px_24px_-16px_rgba(7,6,6,0.6)]"
                  />
                </div>

                <div className="flex flex-1 items-start justify-between gap-2 px-1.5 pt-3 pb-1.5">
                  <div className="min-w-0">
                    <h3 className="font-cabinet break-words text-[15px] font-bold leading-snug tracking-[0.01em] text-[var(--ink-primary)] sm:text-base">
                      {member.name}
                    </h3>
                    <p
                      className={clsx(
                        'mt-1 break-words text-xs font-semibold tracking-[0.05em] uppercase',
                        isCaptain
                          ? 'text-[var(--accent-gold-text)]'
                          : 'text-[var(--accent-orange-text)]'
                      )}
                    >
                      {member.roles.map((role, index) => (
                        <Fragment key={role}>
                          {index > 0 && (
                            <span className="normal-case"> and </span>
                          )}
                          {role}
                        </Fragment>
                      ))}
                    </p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Quiet ambient flock pause/play toggle (hidden under prefers-reduced-motion) */}
      {!shouldReduceMotion && (
        <div className="relative z-10 mx-auto mt-6 flex max-w-[1360px] justify-end px-4 sm:px-6 lg:px-10">
          <button
            type="button"
            onClick={() => setBoidsPaused((prev) => !prev)}
            aria-pressed={boidsPaused}
            aria-label={
              boidsPaused
                ? 'Resume Meet the Team flock animation'
                : 'Pause Meet the Team flock animation'
            }
            title={boidsPaused ? 'Resume flock motion' : 'Pause flock motion'}
            className="ares-btn inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
          >
            <span className="icon-morph flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.12] bg-[var(--bg-void)]/85 transition-colors hover:border-white/[0.28]">
              <Pause
                aria-hidden="true"
                className="icon-morph-layer absolute h-3.5 w-3.5"
                data-visible={!boidsPaused}
                strokeWidth={1.75}
              />
              <Play
                aria-hidden="true"
                className="icon-morph-layer absolute h-3.5 w-3.5 translate-x-[0.5px]"
                data-visible={boidsPaused}
                strokeWidth={1.75}
              />
            </span>
          </button>
        </div>
      )}
    </section>
  )
}
