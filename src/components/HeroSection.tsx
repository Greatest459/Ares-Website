import { type PointerEvent } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void
  ambientPaused: boolean
  onToggleAmbient: () => void
}

// Critically damped Apple-style spring (bounce: 0) for subtle optical crest depth
const CREST_SPRING = {
  type: 'spring' as const,
  stiffness: 155,
  damping: 28,
  mass: 0.6,
}

/** Fetched via better-icons MCP: ph:handshake-duotone */
function HandshakeDuotoneIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 256 256"
      className={className}
      fill="currentColor"
    >
      <path
        d="m200 152l-40 40l-64-16l-56-40l32.68-65.37L128 56l55.32 14.63l.28 1.37H144l-45.66 44.29a8 8 0 0 0 1.38 12.42C117.23 139.9 141 139.13 160 120Z"
        opacity=".24"
      />
      <path d="m254.3 107.91l-25.52-51.06a16 16 0 0 0-21.47-7.15l-24.87 12.43l-52.39-13.86a8.14 8.14 0 0 0-4.1 0L73.56 62.13L48.69 49.7a16 16 0 0 0-21.47 7.15L1.7 107.9a16 16 0 0 0 7.15 21.47l27 13.51l55.49 39.63a8.1 8.1 0 0 0 2.71 1.25l64 16a8 8 0 0 0 7.6-2.1l55.07-55.08l26.42-13.21a16 16 0 0 0 7.15-21.46Zm-54.89 33.37L165 113.72a8 8 0 0 0-10.68.61C136.51 132.27 116.66 130 104 122l43.24-42h31.81l27.21 54.41ZM41.53 64L62 74.22l-25.57 51.05L16 115.06Zm116 119.13l-58.11-14.52l-49.2-35.14l28-56L128 64.28l9.8 2.59l-45 43.68l-.08.09a16 16 0 0 0 2.72 24.81c20.56 13.13 45.37 11 64.91-5L188 152.66Zm62-57.87l-25.52-51L214.47 64L240 115.06Zm-87.75 92.67a8 8 0 0 1-7.75 6.06a8 8 0 0 1-1.95-.24l-41.67-10.42a7.9 7.9 0 0 1-2.71-1.25l-26.35-18.82a8 8 0 0 1 9.3-13l25.11 17.94L126 208.24a8 8 0 0 1 5.82 9.7Z" />
    </svg>
  )
}

/** Fetched via better-icons MCP: ph:cpu-duotone */
function CpuDuotoneIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 256 256"
      className={className}
      fill="currentColor"
    >
      <path
        d="M200 48H56a8 8 0 0 0-8 8v144a8 8 0 0 0 8 8h144a8 8 0 0 0 8-8V56a8 8 0 0 0-8-8m-48 104h-48v-48h48Z"
        opacity=".24"
      />
      <path d="M152 96h-48a8 8 0 0 0-8 8v48a8 8 0 0 0 8 8h48a8 8 0 0 0 8-8v-48a8 8 0 0 0-8-8m-8 48h-32v-32h32Zm88 0h-16v-32h16a8 8 0 0 0 0-16h-16V56a16 16 0 0 0-16-16h-40V24a8 8 0 0 0-16 0v16h-32V24a8 8 0 0 0-16 0v16H56a16 16 0 0 0-16 16v40H24a8 8 0 0 0 0 16h16v32H24a8 8 0 0 0 0 16h16v40a16 16 0 0 0 16 16h40v16a8 8 0 0 0 16 0v-16h32v16a8 8 0 0 0 16 0v-16h40a16 16 0 0 0 16-16v-40h16a8 8 0 0 0 0-16m-32 56H56V56h144z" />
    </svg>
  )
}

/** Fetched via better-icons MCP: ph:pause-duotone */
function PauseDuotoneIcon({
  className,
  visible,
}: {
  className?: string
  visible: boolean
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 256 256"
      className={className}
      data-visible={visible}
      fill="currentColor"
    >
      <path
        d="M208 48v160a8 8 0 0 1-8 8h-40a8 8 0 0 1-8-8V48a8 8 0 0 1 8-8h40a8 8 0 0 1 8 8M96 40H56a8 8 0 0 0-8 8v160a8 8 0 0 0 8 8h40a8 8 0 0 0 8-8V48a8 8 0 0 0-8-8"
        opacity=".24"
      />
      <path d="M200 32h-40a16 16 0 0 0-16 16v160a16 16 0 0 0 16 16h40a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16m0 176h-40V48h40ZM96 32H56a16 16 0 0 0-16 16v160a16 16 0 0 0 16 16h40a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16m0 176H56V48h40Z" />
    </svg>
  )
}

/** Fetched via better-icons MCP: ph:play-duotone */
function PlayDuotoneIcon({
  className,
  visible,
}: {
  className?: string
  visible: boolean
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 256 256"
      className={className}
      data-visible={visible}
      fill="currentColor"
    >
      <path
        d="M228.23 134.69L84.15 222.81A8 8 0 0 1 72 216.12V39.88a8 8 0 0 1 12.15-6.69l144.08 88.12a7.82 7.82 0 0 1 0 13.38"
        opacity=".24"
      />
      <path d="M232.4 114.49L88.32 26.35a16 16 0 0 0-16.2-.3A15.86 15.86 0 0 0 64 39.87v176.26A15.94 15.94 0 0 0 80 232a16.07 16.07 0 0 0 8.36-2.35l144.04-88.14a15.81 15.81 0 0 0 0-27ZM80 215.94V40l143.83 88Z" />
    </svg>
  )
}

export function HeroSection({
  onNavigate,
  ambientPaused,
  onToggleAmbient,
}: HeroSectionProps) {
  const shouldReduceMotion = Boolean(useReducedMotion())

  // Subtle critically-damped spring offset for the ARES crest only (text stays rock steady)
  const rawCrestX = useMotionValue(0)
  const rawCrestY = useMotionValue(0)
  const crestX = useSpring(rawCrestX, CREST_SPRING)
  const crestY = useSpring(rawCrestY, CREST_SPRING)

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || event.pointerType !== 'mouse' || ambientPaused) {
      return
    }
    const rect = event.currentTarget.getBoundingClientRect()
    const u = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))
    const v = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height))

    rawCrestX.set((u - 0.5) * 9)
    rawCrestY.set((v - 0.5) * 6)
  }

  const handlePointerLeave = () => {
    rawCrestX.set(0)
    rawCrestY.set(0)
  }

  const handleToggleClick = () => {
    if (!ambientPaused) {
      rawCrestX.set(0)
      rawCrestY.set(0)
    }
    onToggleAmbient()
  }

  return (
    <section
      id="hero"
      aria-label="FTC ARES 23438 Intro"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative z-10 flex min-h-[calc(100svh-68px)] flex-col justify-between px-4 pt-6 pb-5 sm:px-6 sm:pt-8 sm:pb-6 lg:px-10"
    >

      {/* Minimal architectural upper calibration corner hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-4 z-10 flex justify-between sm:inset-x-8 sm:top-6"
      >
        <span className="block h-5 w-5 border-t border-l border-[var(--ares-orange)]/35" />
        <span className="block h-5 w-5 border-t border-r border-[var(--ares-orange)]/35" />
      </div>

      {/* Center Monument — razor-clean obsidian breathing space behind typography */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col items-center justify-center py-6 text-center sm:py-8">
        {/* Precision ARES Spartan emblem (unboxed, zero circle behind it) */}
        <motion.div
          style={
            shouldReduceMotion || ambientPaused
              ? undefined
              : { x: crestX, y: crestY }
          }
          className="hero-enter-crest group relative mb-6 flex h-28 w-28 items-center justify-center sm:mb-7 sm:h-36 sm:w-36"
        >
          <img
            src="/images/ares-logo.png"
            alt="FTC ARES 23438 Spartan helmet emblem"
            className="ares-crest-img relative z-10 h-full w-full object-contain"
            width={128}
            height={160}
            decoding="sync"
          />
        </motion.div>

        {/* Steady Team Name & Number formatted as "FTC ARES 23438" with masked kinetic rise */}
        <h1
          className="font-greek flex w-full flex-nowrap items-baseline justify-center gap-x-3.5 font-black leading-[1.06] tracking-[0.055em] sm:gap-x-8"
          style={{ fontSize: 'clamp(1.85rem, 6.2vw, 5.5rem)' }}
        >
          <span className="hero-word-mask inline-block py-1">
            <span className="hero-word-primary inline-block whitespace-nowrap text-[var(--ink-primary)]">
              FTC ARES
            </span>
          </span>{' '}
          <span className="hero-word-mask inline-block py-1">
            <span className="hero-word-number tabular-nums inline-block whitespace-nowrap text-[var(--ares-orange)]">
              23438
            </span>
          </span>
        </h1>

        {/* Precision horizontal forge hairline drawn outward from center */}
        <div
          aria-hidden="true"
          className="hero-enter-rule mt-4 h-px w-28 sm:mt-5 sm:w-44"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,51,34,0) 0%, rgba(255,107,26,0.75) 30%, rgba(255,208,38,0.95) 50%, rgba(255,107,26,0.75) 70%, rgba(255,51,34,0) 100%)',
          }}
        />

        <p className="hero-enter-copy mt-5 max-w-[56ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:mt-6 sm:text-lg">
          Fifteen student engineers, programmers, and outreach leaders competing
          in <em>FIRST</em>
          <sup>®</sup> Tech Challenge — building competition robotics backed by
          custom community partnerships.
        </p>

        {/* Crisp cyber-chamfered CTAs with Phosphor duotone icons & clean step-and-press feedback */}
        <div className="hero-enter-actions mt-7 flex flex-wrap items-center justify-center gap-3.5 sm:mt-9 sm:gap-4">
          <button
            id="hero-sponsor-cta"
            type="button"
            onClick={() => onNavigate('sponsorships')}
            className="ares-btn ares-btn-step cyber-chamfer-sm group inline-flex min-h-[48px] items-center gap-2.5 border border-[var(--ares-gold)]/90 bg-[var(--ares-red)] px-6 py-3.5 text-sm font-bold tracking-[0.06em] uppercase text-[#FFFDF8] shadow-[var(--shadow-plate)] hover:bg-[#DC2616] sm:px-7"
          >
            <HandshakeDuotoneIcon className="ares-icon-nudge h-[18px] w-[18px] shrink-0 text-[#FFD84D]" />
            <span>Reach Out to Sponsor</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('our-robot')}
            className="ares-btn ares-btn-step cyber-chamfer-sm group inline-flex min-h-[48px] items-center gap-2.5 border border-[var(--border-strong)] bg-[#140E0C]/92 px-6 py-3.5 text-sm font-bold tracking-[0.06em] uppercase text-[var(--ink-primary)] hover:border-[var(--ares-gold)] hover:bg-[#1E1410] hover:text-[var(--accent-gold-text)] sm:px-7"
          >
            <CpuDuotoneIcon className="ares-icon-nudge h-[18px] w-[18px] shrink-0 text-[var(--ares-orange)]" />
            <span>Inspect Our Robot</span>
          </button>
        </div>
      </div>

      {/* Bottom Rail: Quiet ambient pause toggle (left) + Unboxed Official FIRST Tech Challenge Logo (right) */}
      <div className="hero-enter-rail relative z-10 mx-auto flex w-full max-w-[1360px] items-center justify-between pt-3.5">
        <div className="flex items-center">
          {!shouldReduceMotion && (
            <button
              type="button"
              onClick={handleToggleClick}
              aria-pressed={ambientPaused}
              aria-label={
                ambientPaused
                  ? 'Resume ambient Intro animation'
                  : 'Pause ambient Intro animation'
              }
              title={
                ambientPaused
                  ? 'Resume ambient animation'
                  : 'Pause ambient animation'
              }
              className="ares-btn inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--ink-secondary)] hover:text-[var(--accent-gold-text)]"
            >
              <span className="icon-morph flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[#0E0A09]/85 transition-colors hover:border-[var(--border-gold)]">
                <PauseDuotoneIcon
                  className="icon-morph-layer absolute h-3.5 w-3.5"
                  visible={!ambientPaused}
                />
                <PlayDuotoneIcon
                  className="icon-morph-layer absolute h-3.5 w-3.5 translate-x-[0.5px]"
                  visible={ambientPaused}
                />
              </span>
            </button>
          )}
        </div>

        <div className="px-4 py-2 sm:px-5 sm:py-3">
          <img
            src="/images/ftc-logo-reverse.png"
            alt="FIRST Tech Challenge official program logo"
            className="h-[60px] w-auto object-contain sm:h-[64px]"
            width={253}
            height={64}
            decoding="sync"
          />
        </div>
      </div>
    </section>
  )
}
