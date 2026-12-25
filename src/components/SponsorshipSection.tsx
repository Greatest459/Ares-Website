import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, Minus, X } from 'lucide-react'
import { toast } from 'sonner'
import {
  SPONSOR_BENEFITS,
  SPONSORSHIP_CONTENT,
  SPONSORSHIP_TIERS,
} from '../data/teamContent'

/** Official multicolor Gmail 'M' mark */
function GmailLogo() {
  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#1C1815] p-1.5">
      <svg
        aria-hidden="true"
        viewBox="0 0 48 36"
        className="size-full"
        fill="none"
      >
        <path
          fill="#4285F4"
          d="M3.27 36h7.64V17.45L0 9.27v23.46A3.27 3.27 0 0 0 3.27 36Z"
        />
        <path
          fill="#34A853"
          d="M37.09 36h7.64A3.27 3.27 0 0 0 48 32.73V9.27l-10.91 8.18V36Z"
        />
        <path
          fill="#FBBC04"
          d="M37.09 3.27v14.18L48 9.27V4.91C48 .86 43.38-1.45 40.15.98l-3.06 2.29Z"
        />
        <path
          fill="#EA4335"
          d="M10.91 17.45V3.27L24 13.09 37.09 3.27v14.18L24 27.27 10.91 17.45Z"
        />
        <path
          fill="#C5221F"
          d="M0 4.91v4.36l10.91 8.18V3.27L7.85.98C4.62-1.45 0 .86 0 4.91Z"
        />
      </svg>
    </span>
  )
}

/** Official Instagram mark */
function InstagramLogo() {
  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#1C1815] p-1.5">
      <svg
        aria-hidden="true"
        viewBox="0 0 256 256"
        className="size-full"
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

const ARES_TOKEN_RE = /(@23438\.ares|Aresftc23438@gmail\.com|ARES|Ares|ares|23438)/g

function renderWithAresFont(text: string) {
  const parts = text.split(ARES_TOKEN_RE)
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

  const copyTeamEmail = useCallback(async () => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current)
    }

    try {
      await navigator.clipboard.writeText(SPONSORSHIP_CONTENT.contactEmail)
      setCopiedEmail(true)
      toast.custom(
        (t) => (
          <div
            role="status"
            aria-live="polite"
            className="font-author flex items-center gap-3 rounded-full border border-white/[0.12] bg-[#161311]/95 py-2 pr-2.5 pl-2.5 text-sm shadow-[0_18px_40px_-12px_rgba(0,0,0,0.85),0_2px_8px_rgba(0,0,0,0.45)] backdrop-blur-md"
          >
            <span
              aria-hidden="true"
              className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#E8833A]/16 text-[#E8833A]"
            >
              <Check className="size-3.5" strokeWidth={2.4} />
            </span>
            <span className="font-medium text-[#FAF3E8]">Copied</span>
            <span
              aria-hidden="true"
              className="h-3.5 w-px shrink-0 bg-white/[0.12]"
            />
            <span className="text-[#C7BCAE]">
              {SPONSORSHIP_CONTENT.contactEmail}
            </span>
            <button
              type="button"
              onClick={() => toast.dismiss(t)}
              aria-label="Dismiss notification"
              className="ml-0.5 flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#9C9084] transition-colors hover:bg-white/[0.08] hover:text-[#FAF3E8]"
            >
              <X className="size-3.5" strokeWidth={2} />
            </button>
          </div>
        ),
        {
          id: 'ares-copy-email',
          duration: 2800,
        }
      )
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedEmail(false)
        copyTimerRef.current = null
      }, 2000)
    } catch {
      toast.custom(
        (t) => (
          <div
            role="status"
            aria-live="polite"
            className="font-author flex items-center gap-3 rounded-full border border-white/[0.12] bg-[#161311]/95 py-2 pr-2.5 pl-4 text-sm shadow-[0_18px_40px_-12px_rgba(0,0,0,0.85),0_2px_8px_rgba(0,0,0,0.45)] backdrop-blur-md"
          >
            <span className="text-[#C7BCAE]">
              Email us at{' '}
              <span className="font-medium text-[#FAF3E8]">
                {SPONSORSHIP_CONTENT.contactEmail}
              </span>
            </span>
            <button
              type="button"
              onClick={() => toast.dismiss(t)}
              aria-label="Dismiss notification"
              className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#9C9084] transition-colors hover:bg-white/[0.08] hover:text-[#FAF3E8]"
            >
              <X className="size-3.5" strokeWidth={2} />
            </button>
          </div>
        ),
        {
          id: 'ares-copy-email',
          duration: 3500,
        }
      )
    }
  }, [])

  return (
    <section
      id="sponsorships"
      aria-labelledby="sponsorships-heading"
      className="ares-sponsorship-surface scroll-mt-[68px] border-t border-white/[0.08] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto flex max-w-[1360px] flex-col gap-20 px-4 sm:px-6 lg:gap-24 lg:px-10">
        {/* Band 1: Story + Numbered Sponsor Benefits Left, Full-Color Real Robot Cutout Right */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="flex min-w-0 flex-col gap-8 lg:col-span-7">
            <div className="flex flex-col gap-4">
              <h2
                id="sponsorships-heading"
                className="font-greek max-w-[18ch] text-3xl font-bold leading-[1.12] tracking-[0.03em] text-[#FAF3E8] sm:text-5xl"
              >
                {SPONSORSHIP_CONTENT.heading}
              </h2>
              <p className="max-w-[58ch] text-base leading-relaxed text-[#C7BCAE] sm:text-lg">
                {SPONSORSHIP_CONTENT.intro}
              </p>
            </div>

            <div className="flex flex-col gap-5 border-t border-white/[0.09] pt-8">
              <div className="flex flex-col gap-1.5">
                <h3 className="font-greek text-2xl font-bold tracking-[0.03em] text-[#FAF3E8]">
                  {SPONSORSHIP_CONTENT.benefitsHeading}
                </h3>
                <p className="max-w-[56ch] text-sm leading-relaxed text-[#9C9084] sm:text-[15px]">
                  {renderWithAresFont(SPONSORSHIP_CONTENT.benefitsIntro)}
                </p>
              </div>

              <ol className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                {SPONSOR_BENEFITS.map((benefit, index) => (
                  <li
                    key={benefit.id}
                    className="flex items-start gap-3.5 border-t border-white/[0.08] pt-4"
                  >
                    <span className="font-author mt-0.5 w-6 shrink-0 text-xs font-medium tabular-nums text-[#E8833A]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="flex min-w-0 flex-col gap-1">
                      <h4 className="font-author text-[15px] font-medium leading-snug text-[#FAF3E8]">
                        {benefit.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-[#9C9084]">
                        {renderWithAresFont(benefit.description)}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Real full-color robot cutout on a calm solid warm-charcoal plate */}
          <div className="flex items-center justify-center lg:col-span-5">
            <div className="flex w-full max-w-[460px] items-center justify-center rounded-2xl border border-white/[0.08] bg-[#161311] p-6 sm:p-8">
              <img
                src="/images/robot-cutout-color.png"
                alt="FTC ARES 23438 competition robot"
                width={1360}
                height={1812}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full max-w-[360px] drop-shadow-[0_20px_28px_rgba(0,0,0,0.55)]"
              />
            </div>
          </div>
        </div>

        {/* Band 2: Clean Flat 4-Column Sponsorship Packages (zero gradients, zero card hover motion) */}
        <div className="flex flex-col gap-6">
          <div>
            <h3 className="font-greek text-2xl font-bold tracking-[0.03em] text-[#FAF3E8] sm:text-3xl">
              {SPONSORSHIP_CONTENT.tableHeading}
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {SPONSORSHIP_TIERS.map((tier) => (
              <article
                key={tier.id}
                className="ares-sponsorship-card flex min-w-0 flex-col p-6"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="size-2 shrink-0 rounded-full"
                    style={{ backgroundColor: tier.accentColor }}
                  />
                  <h4
                    className="font-greek text-lg font-bold tracking-[0.04em]"
                    style={{ color: tier.accentColor }}
                  >
                    {tier.name}
                  </h4>
                </div>

                <p className="font-author mt-5 text-[30px] font-semibold leading-none tracking-[-0.02em] tabular-nums text-[#FAF3E8]">
                  {tier.priceRange}
                </p>

                <div
                  role="separator"
                  className="my-5 h-px w-full bg-white/[0.08]"
                />

                <dl className="flex flex-1 flex-col gap-3 text-sm">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[#9C9084]">Apparel</dt>
                    <dd className="font-medium tabular-nums text-[#FAF3E8]">
                      {tier.apparelSpace}
                    </dd>
                  </div>

                  <div className="flex flex-col gap-0.5 pt-1">
                    <dt className="text-xs text-[#9C9084]">Social media</dt>
                    <dd className="leading-snug text-[#C7BCAE]">
                      {tier.socialMediaPost}
                    </dd>
                  </div>

                  <div className="flex flex-col gap-0.5">
                    <dt className="text-xs text-[#9C9084]">Website</dt>
                    <dd className="leading-snug text-[#C7BCAE]">
                      {tier.websiteSpace}
                    </dd>
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-4 border-t border-white/[0.08] pt-3">
                    <dt className="text-[#9C9084]">Robot sticker</dt>
                    <dd>
                      {tier.robotSticker ? (
                        <span className="inline-flex items-center gap-1.5 font-medium text-[#FAF3E8]">
                          <Check
                            className="size-3.5 shrink-0 text-[#E8833A]"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          <span>Included</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[#9C9084]">
                          <Minus
                            className="size-3.5 shrink-0"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>Not included</span>
                        </span>
                      )}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>

        {/* Band 3: Support Our Team! + Real Candid Workshop Photo + Direct Contact */}
        <div className="ares-sponsorship-card grid grid-cols-1 overflow-hidden lg:grid-cols-12">
          {/* Left: Full robotics team group photo */}
          <div className="relative min-h-[240px] bg-[#1A1614] lg:col-span-4 lg:min-h-0">
            <img
              src="/images/support-team-group.jpg"
              alt="FTC ARES 23438 and robotics teammates posing together in the gym"
              width={2000}
              height={1500}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* Middle: Switzer heading, exact message, single solid accent CTA */}
          <div className="flex min-w-0 flex-col justify-between gap-6 border-t border-white/[0.08] p-6 sm:p-8 lg:col-span-4 lg:border-t-0 lg:border-l">
            <div className="flex flex-col gap-3">
              <h3 className="font-switzer text-2xl font-bold leading-tight tracking-[-0.02em] text-[#FAF3E8] sm:text-[26px]">
                {SPONSORSHIP_CONTENT.customOfferHeading}
              </h3>
              <p className="text-sm leading-relaxed text-[#C7BCAE] sm:text-[15px]">
                {renderWithAresFont(SPONSORSHIP_CONTENT.customOfferNote)}
              </p>
              <p className="text-xs leading-relaxed text-[#9C9084] sm:text-sm">
                Packages are optional — custom offers, parts, tools, and
                material donations are always welcome.
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={() => void copyTeamEmail()}
                className="ares-touch-btn inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#E85D26] px-5 py-2.5 text-sm font-medium text-[#FFFDF8] hover:bg-[#D44E1B]"
              >
                <span>
                  {copiedEmail
                    ? 'Email copied!'
                    : 'Send a custom offer email'}
                </span>
                <span
                  className="icon-morph size-4 shrink-0"
                  aria-hidden="true"
                >
                  <Copy
                    className="icon-morph-layer absolute size-4"
                    data-visible={!copiedEmail}
                    strokeWidth={1.75}
                  />
                  <Check
                    className="icon-morph-layer absolute size-4"
                    data-visible={copiedEmail}
                    strokeWidth={2.2}
                  />
                </span>
              </button>
            </div>
          </div>

          {/* Right: Quiet hairline-divided Gmail & Instagram contact rows */}
          <div className="flex min-w-0 flex-col justify-center divide-y divide-white/[0.08] border-t border-white/[0.08] lg:col-span-4 lg:border-t-0 lg:border-l">
            {/* Gmail Row */}
            <div className="ares-contact-row group flex flex-col items-stretch gap-3 p-6 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-stretch xl:flex-row xl:items-center">
              <a
                href={`mailto:${SPONSORSHIP_CONTENT.contactEmail}`}
                title={SPONSORSHIP_CONTENT.contactEmail}
                className="flex min-w-0 flex-1 items-center gap-3"
              >
                <GmailLogo />
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-[#9C9084]">Email</p>
                  <p className="break-words text-sm font-medium text-[#FAF3E8] transition-colors group-hover:text-white sm:truncate">
                    {SPONSORSHIP_CONTENT.contactEmail}
                  </p>
                </div>
              </a>

              <button
                type="button"
                onClick={() => void copyTeamEmail()}
                aria-label={
                  copiedEmail
                    ? 'Team email copied'
                    : 'Copy team email address'
                }
                className="ares-touch-btn inline-flex min-h-[40px] w-full shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#1C1815] px-3 py-1.5 text-xs font-medium text-[#C7BCAE] hover:border-white/25 hover:text-[#FAF3E8] sm:w-auto lg:w-full xl:w-auto"
              >
                <span
                  className="icon-morph size-3.5 shrink-0"
                  aria-hidden="true"
                >
                  <Copy
                    className="icon-morph-layer absolute size-3.5"
                    data-visible={!copiedEmail}
                    strokeWidth={1.6}
                  />
                  <Check
                    className="icon-morph-layer absolute size-3.5 text-[#E8833A]"
                    data-visible={copiedEmail}
                    strokeWidth={2.2}
                  />
                </span>
                <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            {/* Instagram Row (@23438.ares) */}
            <a
              href={SPONSORSHIP_CONTENT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ares-contact-row group flex min-h-[44px] items-center justify-between gap-3 p-6"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <InstagramLogo />
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-[#9C9084]">Instagram</p>
                  <p className="truncate text-sm font-medium text-[#FAF3E8] transition-colors group-hover:text-white">
                    {SPONSORSHIP_CONTENT.instagramHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="size-4 shrink-0 text-[#9C9084] transition-colors group-hover:text-[#FAF3E8]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
