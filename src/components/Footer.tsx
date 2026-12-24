import { NAV_SECTIONS } from '../data/teamContent'

interface FooterProps {
  onNavigate: (sectionId: string) => void
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-void)] py-12 sm:py-16">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          {/* Team crest & wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="ares-btn group flex items-center gap-4 py-1 text-left"
            aria-label="FTC ARES 23438 — Return to top"
          >
            <img
              src="/images/ares-logo.png"
              alt="FTC ARES 23438 team crest"
              className="ares-crest-img h-14 w-[45px] shrink-0 object-contain"
              width={45}
              height={56}
              decoding="async"
            />
            <div>
              <p className="font-greek text-xl font-bold tracking-[0.08em] text-[var(--ink-primary)]">
                FTC ARES 23438
              </p>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                Student-Led <em>FIRST</em>
                <sup>®</sup> Tech Challenge Robotics Team
              </p>
            </div>
          </button>

          {/* Quick section navigation */}
          <nav
            aria-label="Footer section links"
            className="flex flex-wrap gap-x-6 gap-y-2"
          >
            {NAV_SECTIONS.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => onNavigate(section.id)}
                className="ares-btn min-h-[44px] text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-gold-text)]"
              >
                {section.label}
              </button>
            ))}
          </nav>

          {/* Official unboxed FIRST Tech Challenge logo with compliant clear space & >=60px height */}
          <div className="px-5 py-3">
            <img
              src="/images/ftc-logo-reverse.png"
              alt="FIRST Tech Challenge program logo"
              className="h-[60px] w-auto object-contain"
              width={237}
              height={60}
              decoding="async"
            />
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--border-subtle)] pt-6 text-xs leading-relaxed text-[var(--ink-muted)]">
          <p>
            <em>FIRST</em>
            <sup>®</sup>, the <em>FIRST</em>
            <sup>®</sup> logo, and <em>FIRST</em>
            <sup>®</sup> Tech Challenge are registered trademarks of For
            Inspiration and Recognition of Science and Technology (
            <em>FIRST</em>).
          </p>
        </div>
      </div>
    </footer>
  )
}
