import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { toast } from 'sonner'
import { SPONSORSHIP_CONTENT } from '../data/teamContent'

/** Crisp Google 2020+ multicolor Gmail 'M' brand emblem */
function GmailLogo() {
  return (
    <span className="ares-brand-icon flex h-11 w-11 shrink-0 items-center justify-center border border-white/10 bg-[#14100E] p-2">
      <svg
        aria-hidden="true"
        viewBox="0 0 48 36"
        className="h-full w-full"
        fill="none"
      >
        {/* Left blue stem */}
        <path
          fill="#4285F4"
          d="M3.27 36h7.64V17.45L0 9.27v23.46A3.27 3.27 0 0 0 3.27 36Z"
        />
        {/* Right green stem */}
        <path
          fill="#34A853"
          d="M37.09 36h7.64A3.27 3.27 0 0 0 48 32.73V9.27l-10.91 8.18V36Z"
        />
        {/* Right yellow shoulder */}
        <path
          fill="#FBBC04"
          d="M37.09 3.27v14.18L48 9.27V4.91C48 .86 43.38-1.45 40.15.98l-3.06 2.29Z"
        />
        {/* Center red V fold */}
        <path
          fill="#EA4335"
          d="M10.91 17.45V3.27L24 13.09 37.09 3.27v14.18L24 27.27 10.91 17.45Z"
        />
        {/* Left crimson shoulder */}
        <path
          fill="#C5221F"
          d="M0 4.91v4.36l10.91 8.18V3.27L7.85.98C4.62-1.45 0 .86 0 4.91Z"
        />
      </svg>
    </span>
  )
}

/** Official Instagram camera emblem (fetched via better-icons MCP: skill-icons:instagram) */
function InstagramLogo() {
  return (
    <span className="ares-brand-icon flex h-11 w-11 shrink-0 items-center justify-center border border-white/10 bg-[#14100E] p-1.5">
      <svg
        aria-hidden="true"
        viewBox="0 0 256 256"
        className="h-full w-full"
        fill="none"
      >
        <defs>
          <radialGradient
            id="ares-ig-warm"
            cx="0"
            cy="0"
            r="1"
            gradientTransform="matrix(0 -253.715 235.975 0 68 275.717)"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#fd5" />
            <stop offset=".1" stopColor="#fd5" />
            <stop offset=".5" stopColor="#ff543e" />
            <stop offset="1" stopColor="#c837ab" />
          </radialGradient>
          <radialGradient
            id="ares-ig-cool"
            cx="0"
            cy="0"
            r="1"
            gradientTransform="rotate(78.68 -32.69 -16.937) scale(113.412 467.488)"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#3771c8" />
            <stop offset=".128" stopColor="#3771c8" />
            <stop offset="1" stopColor="#60f" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="256" height="256" fill="url(#ares-ig-warm)" rx="60" />
        <rect width="256" height="256" fill="url(#ares-ig-cool)" rx="60" />
        <path
          fill="#fff"
          d="M128.009 28c-27.158 0-30.567.119-41.233.604c-10.646.488-17.913 2.173-24.271 4.646c-6.578 2.554-12.157 5.971-17.715 11.531c-5.563 5.559-8.98 11.138-11.542 17.713c-2.48 6.36-4.167 13.63-4.646 24.271c-.477 10.667-.602 14.077-.602 41.236s.12 30.557.604 41.223c.49 10.646 2.175 17.913 4.646 24.271c2.556 6.578 5.973 12.157 11.533 17.715c5.557 5.563 11.136 8.988 17.709 11.542c6.363 2.473 13.631 4.158 24.275 4.646c10.667.485 14.073.604 41.23.604c27.161 0 30.559-.119 41.225-.604c10.646-.488 17.921-2.173 24.284-4.646c6.575-2.554 12.146-5.979 17.702-11.542c5.563-5.558 8.979-11.137 11.542-17.712c2.458-6.361 4.146-13.63 4.646-24.272c.479-10.666.604-14.066.604-41.225s-.125-30.567-.604-41.234c-.5-10.646-2.188-17.912-4.646-24.27c-2.563-6.578-5.979-12.157-11.542-17.716c-5.562-5.562-11.125-8.979-17.708-11.53c-6.375-2.474-13.646-4.16-24.292-4.647c-10.667-.485-14.063-.604-41.23-.604zm-8.971 18.021c2.663-.004 5.634 0 8.971 0c26.701 0 29.865.096 40.409.575c9.75.446 15.042 2.075 18.567 3.444c4.667 1.812 7.994 3.979 11.492 7.48c3.5 3.5 5.666 6.833 7.483 11.5c1.369 3.52 3 8.812 3.444 18.562c.479 10.542.583 13.708.583 40.396s-.104 29.855-.583 40.396c-.446 9.75-2.075 15.042-3.444 18.563c-1.812 4.667-3.983 7.99-7.483 11.488c-3.5 3.5-6.823 5.666-11.492 7.479c-3.521 1.375-8.817 3-18.567 3.446c-10.542.479-13.708.583-40.409.583c-26.702 0-29.867-.104-40.408-.583c-9.75-.45-15.042-2.079-18.57-3.448c-4.666-1.813-8-3.979-11.5-7.479s-5.666-6.825-7.483-11.494c-1.369-3.521-3-8.813-3.444-18.563c-.479-10.542-.575-13.708-.575-40.413s.096-29.854.575-40.396c.446-9.75 2.075-15.042 3.444-18.567c1.813-4.667 3.983-8 7.484-11.5s6.833-5.667 11.5-7.483c3.525-1.375 8.819-3 18.569-3.448c9.225-.417 12.8-.542 31.437-.563zm62.351 16.604c-6.625 0-12 5.37-12 11.996c0 6.625 5.375 12 12 12s12-5.375 12-12s-5.375-12-12-12zm-53.38 14.021c-28.36 0-51.354 22.994-51.354 51.355s22.994 51.344 51.354 51.344c28.361 0 51.347-22.983 51.347-51.344c0-28.36-22.988-51.355-51.349-51.355zm0 18.021c18.409 0 33.334 14.923 33.334 33.334c0 18.409-14.925 33.334-33.334 33.334s-33.333-14.925-33.333-33.334c0-18.411 14.923-33.334 33.333-33.334"
        />
      </svg>
    </span>
  )
}

function renderWithAresFont(text: string) {
  const parts = text.split(/(ARES|Ares|ares|23438)/g)
  return parts.map((part, index) =>
    part === 'ARES' ||
    part === 'Ares' ||
    part === 'ares' ||
    part === '23438' ? (
      <span
        key={index}
        className="font-greek tracking-[0.04em] text-[inherit]"
      >
        {part}
      </span>
    ) : (
      part
    )
  )
}

export function SponsorshipSection() {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const copyTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  const handleCopyEmail = async () => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current)
    }

    try {
      await navigator.clipboard.writeText(SPONSORSHIP_CONTENT.contactEmail)
      setCopiedEmail(true)
      toast.success('Email copied to clipboard', {
        id: 'ares-copy-email',
        description: SPONSORSHIP_CONTENT.contactEmail,
      })
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedEmail(false)
        copyTimerRef.current = null
      }, 2000)
    } catch {
      toast.info(`Email us at ${SPONSORSHIP_CONTENT.contactEmail}`)
    }
  }

  return (
    <section
      id="sponsorships"
      aria-labelledby="sponsorships-heading"
      className="cyber-mesh-bg scroll-mt-[68px] bg-[var(--bg-surface)] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="mb-10 border-b border-[var(--border-subtle)] pb-6 sm:mb-14">
          <h2
            id="sponsorships-heading"
            className="font-greek max-w-[24ch] text-3xl font-bold leading-tight tracking-[0.03em] text-[var(--ink-primary)] sm:text-5xl"
          >
            {SPONSORSHIP_CONTENT.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Why Funding & Resources Directly Accelerate ARES 23438 */}
          <div className="min-w-0 lg:col-span-7">
            <p className="max-w-[65ch] text-lg leading-relaxed text-[var(--ink-secondary)] sm:text-xl sm:leading-relaxed">
              {SPONSORSHIP_CONTENT.intro}
            </p>

            {/* Ruled editorial impact breakdown (zero package deals or pricing tiers) */}
            <div className="mt-10 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {SPONSORSHIP_CONTENT.impactAreas.map((area, index) => {
                const dotColor =
                  index === 0
                    ? 'var(--ares-red)'
                    : index === 1
                      ? 'var(--ares-orange)'
                      : 'var(--ares-gold)'

                return (
                  <div
                    key={area.title}
                    className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6 sm:py-7"
                  >
                    <div className="flex min-w-0 items-start gap-3 sm:col-span-5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-2.5 w-2.5 shrink-0"
                        style={{ backgroundColor: dotColor }}
                      />
                      <h3 className="font-greek break-words text-lg font-bold leading-snug text-[var(--ink-primary)]">
                        {area.title}
                      </h3>
                    </div>
                    <p className="max-w-[60ch] text-sm leading-relaxed text-[var(--ink-secondary)] sm:col-span-7 sm:text-base">
                      {renderWithAresFont(area.detail)}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right: Direct Contact Channels Only — Gmail & Instagram (no contact form, no packages) */}
          <div className="min-w-0 lg:col-span-5">
            <div className="reticle-frame border border-[var(--border-gold)] bg-[var(--bg-void)] p-5 shadow-[var(--shadow-plate)] sm:p-8">
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {renderWithAresFont(SPONSORSHIP_CONTENT.customOfferNote)}
              </p>

              <div className="mt-7 space-y-4">
                {/* Gmail Contact Channel */}
                <div className="ares-hover-lift cyber-chamfer-sm group border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 sm:flex-nowrap">
                    <a
                      href={`mailto:${SPONSORSHIP_CONTENT.contactEmail}`}
                      title={SPONSORSHIP_CONTENT.contactEmail}
                      className="flex min-w-0 flex-1 items-center gap-3.5"
                    >
                      <GmailLogo />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold tracking-[0.1em] uppercase text-[var(--ink-muted)]">
                          Email
                        </p>
                        <p className="break-all text-sm font-bold text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-gold-text)] sm:truncate sm:text-base">
                          {SPONSORSHIP_CONTENT.contactEmail}
                        </p>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={
                        copiedEmail
                          ? 'Team email copied'
                          : 'Copy team email address'
                      }
                      className="ares-btn cyber-chamfer-sm inline-flex min-h-[44px] shrink-0 items-center gap-2 border border-[var(--border-gold)] bg-[var(--bg-void)] px-3.5 py-2 text-xs font-bold tracking-[0.06em] uppercase text-[var(--ink-primary)] hover:bg-[var(--ares-gold)] hover:text-[var(--ink-on-gold)]"
                    >
                      <span
                        className="icon-morph h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      >
                        <Copy
                          className="icon-morph-layer absolute h-3.5 w-3.5"
                          data-visible={!copiedEmail}
                          strokeWidth={2}
                        />
                        <Check
                          className="icon-morph-layer absolute h-3.5 w-3.5"
                          data-visible={copiedEmail}
                          strokeWidth={2.5}
                        />
                      </span>
                      <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                {/* Instagram Contact Channel (@23438.ares) */}
                <a
                  href={SPONSORSHIP_CONTENT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ares-btn ares-hover-lift cyber-chamfer-sm group flex min-h-[44px] items-center justify-between gap-4 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 hover:border-[var(--ares-gold)] sm:p-5"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3.5">
                    <InstagramLogo />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold tracking-[0.1em] uppercase text-[var(--ink-muted)]">
                        Instagram
                      </p>
                      <p className="truncate text-base font-bold text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-gold-text)] sm:text-lg">
                        {SPONSORSHIP_CONTENT.instagramHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="ares-icon-tr h-5 w-5 shrink-0 text-[var(--accent-orange-text)]"
                    strokeWidth={2.2}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
