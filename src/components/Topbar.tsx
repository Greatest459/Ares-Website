import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import clsx from 'clsx'
import { GALLERY_NAV_ITEM, NAV_SECTIONS } from '../data/teamContent'

const TOPBAR_NAV_ITEMS = [...NAV_SECTIONS, GALLERY_NAV_ITEM]

interface TopbarProps {
  activeSection: string
  onNavigate: (sectionId: string) => void
}

const RAIL_SPRING = {
  type: 'spring' as const,
  stiffness: 520,
  damping: 38,
  mass: 0.5,
}

export function Topbar({ activeSection, onNavigate }: TopbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement | null>(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false)
    onNavigate(sectionId)
  }

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 h-[68px] border-b backdrop-blur-md"
      style={{
        backgroundColor: 'var(--topbar-bg)',
        borderColor: 'var(--topbar-border)',
      }}
    >
      <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Top-left: ARES Logo on the left of "Ares" */}
        <button
          type="button"
          onClick={() => handleNavClick('hero')}
          className="ares-btn group flex min-h-[44px] shrink-0 items-center gap-3 py-1 text-left focus-visible:outline-2"
          aria-label="FTC ARES 23438 — Return to top"
        >
          <img
            src="/images/ares-logo.png"
            alt="ARES 23438 crest logo"
            className="ares-crest-img h-10 w-8 shrink-0 object-contain"
            width={32}
            height={40}
            decoding="async"
          />
          <span className="font-greek text-xl font-bold tracking-[0.14em] text-[#FAF3E8] sm:text-2xl">
            Ares
          </span>
        </button>

        {/* Center: Working section navigation buttons + exclusive Gallery page entry */}
        <nav
          aria-label="Primary sections"
          className="hidden items-center gap-0.5 lg:flex xl:gap-2"
        >
          {TOPBAR_NAV_ITEMS.map((section) => {
            const isActive = activeSection === section.id
            const isGallery = section.id === GALLERY_NAV_ITEM.id
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => handleNavClick(section.id)}
                aria-current={
                  isActive ? (isGallery ? 'page' : 'location') : undefined
                }
                className={clsx(
                  'ares-btn relative min-h-[44px] whitespace-nowrap px-2.5 py-2 text-sm font-semibold tracking-[0.04em] transition-colors xl:px-3.5',
                  isActive
                    ? 'text-[#FAF3E8]'
                    : 'text-[#B5A696] hover:text-[#FAF3E8]'
                )}
              >
                <span>{section.label}</span>
                {isActive && (
                  <motion.span
                    layoutId={shouldReduceMotion ? undefined : 'topbar-active-rail'}
                    transition={shouldReduceMotion ? { duration: 0 } : RAIL_SPRING}
                    aria-hidden="true"
                    className="absolute inset-x-2.5 bottom-1.5 h-[2.5px] bg-[#FF3322] xl:inset-x-3.5"
                  />
                )}
              </button>
            )
          })}
        </nav>

        {/* Right: Cream CTA matching Topbar.png + Interruptible Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => handleNavClick('sponsorships')}
            className="hero-cta-primary hidden min-h-[44px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#FAF3E8] px-5 py-2.5 text-sm font-semibold tracking-[-0.005em] text-[#090707] sm:inline-flex"
          >
            <span>Sponsor Us!</span>
            <ArrowUpRight
              aria-hidden="true"
              className="hero-cta-arrow-tr size-4 shrink-0"
              strokeWidth={2}
            />
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="ares-btn flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--border-strong)] bg-white/[0.03] text-[#FAF3E8] lg:hidden"
          >
            <span className="icon-morph h-5 w-5" aria-hidden="true">
              <Menu
                className="icon-morph-layer absolute h-5 w-5"
                data-visible={!mobileOpen}
                strokeWidth={2}
              />
              <X
                className="icon-morph-layer absolute h-5 w-5"
                data-visible={mobileOpen}
                strokeWidth={2}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Interruptible mobile navigation sheet (kept mounted for smooth mid-flight reversal & instant pass-through on close) */}
      <div
        id="mobile-nav-panel"
        data-open={mobileOpen}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        className="mobile-nav-sheet absolute inset-x-0 top-[68px] border-b border-[var(--border-strong)] bg-[#070606]/98 px-4 pt-3 pb-5 shadow-2xl lg:hidden"
      >
        <nav aria-label="Mobile sections" className="flex flex-col gap-1">
          {TOPBAR_NAV_ITEMS.map((section) => {
            const isActive = activeSection === section.id
            return (
              <button
                key={section.id}
                type="button"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => handleNavClick(section.id)}
                className={clsx(
                  'ares-btn flex min-h-[44px] items-center justify-between px-3 py-3 text-left text-base font-semibold',
                  isActive
                    ? 'bg-[#FF3322]/15 text-[#FAF3E8]'
                    : 'text-[#C2B3A3] hover:bg-white/[0.04] hover:text-[#FAF3E8]'
                )}
              >
                <span>{section.label}</span>
                {isActive && (
                  <span
                    className="h-2 w-2 shrink-0 bg-[#FF3322]"
                    aria-hidden="true"
                  />
                )}
              </button>
            )
          })}
        </nav>

        <button
          type="button"
          tabIndex={mobileOpen ? 0 : -1}
          onClick={() => handleNavClick('sponsorships')}
          className="hero-cta-primary mt-4 flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FAF3E8] px-5 py-3 text-sm font-semibold tracking-[-0.005em] text-[#090707]"
        >
          <span>Sponsor Us!</span>
          <ArrowUpRight
            aria-hidden="true"
            className="hero-cta-arrow-tr size-4 shrink-0"
            strokeWidth={2}
          />
        </button>
      </div>
    </header>
  )
}
