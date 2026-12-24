import { useCallback, useEffect, useRef, useState } from 'react'
import { Toaster } from 'sonner'
import { Topbar } from './components/Topbar'
import { EarthStageWrapper } from './components/EarthStageWrapper'
import { MeetTheTeamSection } from './components/MeetTheTeamSection'
import { OurRobotSection } from './components/OurRobotSection'
import { SponsorshipSection } from './components/SponsorshipSection'
import { GalleryPage } from './components/GalleryPage'
import { Footer } from './components/Footer'
import { GALLERY_NAV_ITEM, NAV_SECTIONS } from './data/teamContent'

type ActivePage = 'home' | 'gallery'

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home')
  const [activeSection, setActiveSection] = useState<string>('hero')
  const pendingSectionRef = useRef<string | null>(null)

  // Track which section currently owns the viewport when on the home page
  useEffect(() => {
    if (activePage !== 'home') return

    const sectionIds = NAV_SECTIONS.map((s) => s.id)

    const updateActiveFromScroll = () => {
      const markerY = window.scrollY + 140
      let current = sectionIds[0]

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const docTop = el.getBoundingClientRect().top + window.scrollY
        if (docTop <= markerY) {
          current = id
        }
      }

      setActiveSection(current)
    }

    updateActiveFromScroll()
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateActiveFromScroll)
  }, [activePage])

  // Complete navigation to a target home section right after leaving Gallery
  useEffect(() => {
    if (activePage !== 'home' || !pendingSectionRef.current) return

    const targetId = pendingSectionRef.current
    pendingSectionRef.current = null

    window.requestAnimationFrame(() => {
      if (targetId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'auto' })
        return
      }
      const target = document.getElementById(targetId)
      target?.scrollIntoView({ behavior: 'auto', block: 'start' })
    })
  }, [activePage])

  const handleNavigate = useCallback(
    (sectionId: string) => {
      if (sectionId === GALLERY_NAV_ITEM.id) {
        setActivePage('gallery')
        setActiveSection(GALLERY_NAV_ITEM.id)
        window.scrollTo({ top: 0, behavior: 'auto' })
        return
      }

      if (activePage !== 'home') {
        pendingSectionRef.current = sectionId
        setActivePage('home')
        setActiveSection(sectionId)
        return
      }

      if (sectionId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        setActiveSection('hero')
        return
      }
      const target = document.getElementById(sectionId)
      if (!target) return
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveSection(sectionId)
    },
    [activePage]
  )

  return (
    <div className="min-h-screen bg-[var(--bg-void)] text-[var(--ink-primary)]">
      <a
        href={activePage === 'gallery' ? '#gallery-main' : '#who-we-are'}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#FFD026] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#070606]"
      >
        Skip to main content
      </a>

      <Topbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="pt-[68px]">
        {activePage === 'gallery' ? (
          <GalleryPage />
        ) : (
          <>
            <EarthStageWrapper onNavigate={handleNavigate} />
            <MeetTheTeamSection />
            <OurRobotSection />
            <SponsorshipSection />
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <Toaster
        theme="dark"
        position="bottom-center"
        toastOptions={{
          style: {
            borderRadius: '0px',
            border: '1px solid var(--border-gold)',
            background: 'var(--bg-elevated)',
            color: 'var(--ink-primary)',
          },
        }}
      />
    </div>
  )
}
