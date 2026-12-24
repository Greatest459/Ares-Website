import { useRef, useState, type PointerEvent } from 'react'
import { useReducedMotion } from 'motion/react'
import { HeroForgeCanvas } from './HeroForgeCanvas'
import { HeroSection } from './HeroSection'
import { WhoWeAreSection } from './WhoWeAreSection'

interface EarthStageWrapperProps {
  onNavigate: (sectionId: string) => void
}

/**
 * Shared cosmic-to-Earth stage wrapping both Intro (#hero) and Who We Are (#who-we-are),
 * allowing the curved Earth sphere to begin in Intro and extend seamlessly to the bottom of Who We Are.
 */
export function EarthStageWrapper({ onNavigate }: EarthStageWrapperProps) {
  const shouldReduceMotion = Boolean(useReducedMotion())
  const [ambientPaused, setAmbientPaused] = useState(false)
  const pointerNormRef = useRef({ x: 0.5, y: 0.45, active: false })

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const u = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))
    const v = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height))

    pointerNormRef.current.x = u
    pointerNormRef.current.y = v
    pointerNormRef.current.active = true
  }

  const handlePointerLeave = () => {
    pointerNormRef.current.active = false
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="hero-forge-ground relative isolate overflow-x-clip border-b border-[var(--border-subtle)] bg-[var(--bg-void)]"
    >
      {/* One continuous starry sky + Earth sphere spanning Intro through the bottom of Who We Are */}
      <HeroForgeCanvas
        paused={ambientPaused}
        reducedMotion={shouldReduceMotion}
        pointerNormRef={pointerNormRef}
      />

      <HeroSection
        onNavigate={onNavigate}
        ambientPaused={ambientPaused}
        onToggleAmbient={() => setAmbientPaused((prev) => !prev)}
      />

      <WhoWeAreSection />
    </div>
  )
}
