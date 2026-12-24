import { useCallback, useEffect, useRef, useState } from 'react'
import { clsx } from 'clsx'
import { ArrowUpRight, Check, Copy, Mail, Minus } from 'lucide-react'
import { toast } from 'sonner'
import {
  SPONSOR_BENEFITS,
  SPONSORSHIP_CONTENT,
  SPONSORSHIP_TIERS,
  type SponsorBenefitIcon,
  type SponsorshipTierId,
} from '../data/teamContent'

/** Crisp Google 2020+ multicolor Gmail 'M' brand emblem */
function GmailLogo() {
  return (
    <span className="ares-brand-icon flex size-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#181311] p-2">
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

/** Official Instagram camera emblem (fetched via better-icons MCP: skill-icons:instagram) */
function InstagramLogo() {
  return (
    <span className="ares-brand-icon flex size-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#181311] p-1.5">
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

/** Crisp Phosphor duotone vector glyphs (fetched via better-icons MCP, zero AI images) */
function BenefitDuotoneIcon({ icon }: { icon: SponsorBenefitIcon }) {
  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[rgba(255,107,26,0.09)] text-[var(--accent-orange-text)]">
      <svg
        aria-hidden="true"
        viewBox="0 0 256 256"
        className="size-5"
        fill="currentColor"
      >
        {icon === 'receipt' ? (
          <>
            <path
              d="M224 56v152l-32-16l-32 16l-32-16l-32 16l-32-16l-32 16V56a8 8 0 0 1 8-8h176a8 8 0 0 1 8 8"
              opacity=".22"
            />
            <path d="M72 104a8 8 0 0 1 8-8h96a8 8 0 0 1 0 16H80a8 8 0 0 1-8-8m8 40h96a8 8 0 0 0 0-16H80a8 8 0 0 0 0 16m152-88v152a8 8 0 0 1-11.58 7.15L192 200.94l-28.42 14.21a8 8 0 0 1-7.16 0L128 200.94l-28.42 14.21a8 8 0 0 1-7.16 0L64 200.94l-28.42 14.21A8 8 0 0 1 24 208V56a16 16 0 0 1 16-16h176a16 16 0 0 1 16 16m-16 0H40v139.06l20.42-10.22a8 8 0 0 1 7.16 0L96 199.06l28.42-14.22a8 8 0 0 1 7.16 0L160 199.06l28.42-14.22a8 8 0 0 1 7.16 0L216 195.06Z" />
          </>
        ) : null}
        {icon === 'social' ? (
          <>
            <path
              d="M240 120a40 40 0 0 1-40 40h-40V80h40a40 40 0 0 1 40 40"
              opacity=".22"
            />
            <path d="M248 120a48.05 48.05 0 0 0-48-48h-39.8c-2.91-.17-53.62-3.74-101.91-44.24A16 16 0 0 0 32 40v160a16 16 0 0 0 26.29 12.25c37.77-31.68 77-40.76 93.71-43.3v31.72a16 16 0 0 0 7.12 13.33l11 7.33A16 16 0 0 0 194.5 212l11.77-44.36A48.07 48.07 0 0 0 248 120M48 199.93V40c42.81 35.91 86.63 45 104 47.24v65.48c-17.35 2.28-61.16 11.35-104 47.21m131 8v.11l-11-7.33V168h21.6ZM200 152h-32V88h32a32 32 0 1 1 0 64" />
          </>
        ) : null}
        {icon === 'banner' ? (
          <>
            <path d="m232 56l-45.71 96H40l48-48l-48-48Z" opacity=".22" />
            <path d="M238.76 51.73A8 8 0 0 0 232 48H40a8 8 0 0 0-5.66 13.66L76.69 104l-42.35 42.34A8 8 0 0 0 40 160h133.62l-28.84 60.56a8 8 0 1 0 14.44 6.88l80-168a8 8 0 0 0-.46-7.71M181.23 144H59.31l34.35-34.34a8 8 0 0 0 0-11.32L59.31 64h160Z" />
          </>
        ) : null}
        {icon === 'apparel' ? (
          <>
            <path
              d="m247.11 78.77l-19.27 36.81a8.44 8.44 0 0 1-7.5 4.42H192V40l51.78 28.25a7.81 7.81 0 0 1 3.33 10.52m-238.22 0l19.27 36.81a8.44 8.44 0 0 0 7.5 4.42H64V40L12.22 68.25a7.81 7.81 0 0 0-3.33 10.52"
              opacity=".22"
            />
            <path d="M247.59 61.22L195.83 33a8 8 0 0 0-3.83-1h-32a8 8 0 0 0-8 8a24 24 0 0 1-48 0a8 8 0 0 0-8-8H64a8 8 0 0 0-3.84 1L8.41 61.22a15.76 15.76 0 0 0-6.59 21.26l19.27 36.81A16.37 16.37 0 0 0 35.67 128H56v80a16 16 0 0 0 16 16h112a16 16 0 0 0 16-16v-80h20.34a16.37 16.37 0 0 0 14.58-8.71l19.27-36.81a15.76 15.76 0 0 0-6.6-21.26M35.67 112a.62.62 0 0 1-.41-.13L16.09 75.26L56 53.48V112ZM184 208H72V48h16.8a40 40 0 0 0 78.38 0H184Zm36.75-96.14a.55.55 0 0 1-.41.14H200V53.48l39.92 21.78Z" />
          </>
        ) : null}
        {icon === 'website' ? (
          <>
            <path
              d="M224 128a96 96 0 1 1-96-96a96 96 0 0 1 96 96"
              opacity=".22"
            />
            <path d="M128 24a104 104 0 1 0 104 104A104.12 104.12 0 0 0 128 24m88 104a87.6 87.6 0 0 1-3.33 24h-38.51a157.4 157.4 0 0 0 0-48h38.51a87.6 87.6 0 0 1 3.33 24m-114 40h52a115.1 115.1 0 0 1-26 45a115.3 115.3 0 0 1-26-45m-3.9-16a140.8 140.8 0 0 1 0-48h59.88a140.8 140.8 0 0 1 0 48ZM40 128a87.6 87.6 0 0 1 3.33-24h38.51a157.4 157.4 0 0 0 0 48H43.33A87.6 87.6 0 0 1 40 128m114-40h-52a115.1 115.1 0 0 1 26-45a115.3 115.3 0 0 1 26 45m52.33 0h-35.62a135.3 135.3 0 0 0-22.3-45.6A88.29 88.29 0 0 1 206.37 88Zm-98.74-45.6A135.3 135.3 0 0 0 85.29 88H49.63a88.29 88.29 0 0 1 57.96-45.6M49.63 168h35.66a135.3 135.3 0 0 0 22.3 45.6A88.29 88.29 0 0 1 49.63 168m98.78 45.6a135.3 135.3 0 0 0 22.3-45.6h35.66a88.29 88.29 0 0 1-57.96 45.6" />
          </>
        ) : null}
        {icon === 'robot' ? (
          <>
            <path
              d="M200 48H56a8 8 0 0 0-8 8v144a8 8 0 0 0 8 8h144a8 8 0 0 0 8-8V56a8 8 0 0 0-8-8m-48 104h-48v-48h48Z"
              opacity=".22"
            />
            <path d="M152 96h-48a8 8 0 0 0-8 8v48a8 8 0 0 0 8 8h48a8 8 0 0 0 8-8v-48a8 8 0 0 0-8-8m-8 48h-32v-32h32Zm88 0h-16v-32h16a8 8 0 0 0 0-16h-16V56a16 16 0 0 0-16-16h-40V24a8 8 0 0 0-16 0v16h-32V24a8 8 0 0 0-16 0v16H56a16 16 0 0 0-16 16v40H24a8 8 0 0 0 0 16h16v32H24a8 8 0 0 0 0 16h16v40a16 16 0 0 0 16 16h40v16a8 8 0 0 0 16 0v-16h32v16a8 8 0 0 0 16 0v-16h40a16 16 0 0 0 16-16v-40h16a8 8 0 0 0 0-16m-32 56H56V56h144z" />
          </>
        ) : null}
      </svg>
    </span>
  )
}

/** Duotone Phosphor emblems for Bronze / Silver / Gold / Diamond tiers */
function TierEmblem({
  tierId,
  color,
}: {
  tierId: SponsorshipTierId
  color: string
}) {
  return (
    <span
      className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]"
      style={{ color }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 256 256"
        className="size-5"
        fill="currentColor"
      >
        {tierId === 'bronze' ? (
          <>
            <path d="M176 96a48 48 0 1 1-48-48a48 48 0 0 1 48 48" opacity=".24" />
            <path d="M216 96a88 88 0 1 0-144 67.83V240a8 8 0 0 0 11.58 7.16L128 225l44.43 22.21a8.1 8.1 0 0 0 3.57.79a8 8 0 0 0 8-8v-76.17A87.85 87.85 0 0 0 216 96M56 96a72 72 0 1 1 72 72a72.08 72.08 0 0 1-72-72m112 131.06l-36.43-18.21a8 8 0 0 0-7.16 0L88 227.06v-52.69a87.89 87.89 0 0 0 80 0ZM128 152a56 56 0 1 0-56-56a56.06 56.06 0 0 0 56 56m0-96a40 40 0 1 1-40 40a40 40 0 0 1 40-40" />
          </>
        ) : null}
        {tierId === 'silver' ? (
          <>
            <path
              d="M216 56v56c0 96-88 120-88 120s-88-24-88-120V56a8 8 0 0 1 8-8h160a8 8 0 0 1 8 8"
              opacity=".24"
            />
            <path d="M208 40H48a16 16 0 0 0-16 16v56c0 52.72 25.52 84.67 46.93 102.19c23.06 18.86 46 25.26 47 25.53a8 8 0 0 0 4.2 0c1-.27 23.91-6.67 47-25.53C198.48 196.67 224 164.72 224 112V56a16 16 0 0 0-16-16m0 72c0 37.07-13.66 67.16-40.6 89.42a129.3 129.3 0 0 1-39.4 22.2a128.3 128.3 0 0 1-38.92-21.81C61.82 179.51 48 149.3 48 112V56h160ZM82.34 141.66a8 8 0 0 1 11.32-11.32L112 148.69l50.34-50.35a8 8 0 0 1 11.32 11.32l-56 56a8 8 0 0 1-11.32 0Z" />
          </>
        ) : null}
        {tierId === 'gold' ? (
          <>
            <path
              d="m216.71 99.73l-15.6 93.59a8 8 0 0 1-7.89 6.68H62.78a8 8 0 0 1-7.89-6.68l-15.6-93.59h.08a19.8 19.8 0 0 0 9.22-4.16L88 144l32-73.65a20 20 0 0 0 15.92 0L168 144l39.39-48.48a19.8 19.8 0 0 0 9.22 4.16Z"
              opacity=".24"
            />
            <path d="M248 80a28 28 0 1 0-51.12 15.77l-26.79 33L146 73.4a28 28 0 1 0-36.06 0l-24.03 55.34l-26.79-33a28 28 0 1 0-26.6 12L47 194.63A16 16 0 0 0 62.78 208h130.44A16 16 0 0 0 209 194.63l14.47-86.85A28 28 0 0 0 248 80M128 40a12 12 0 1 1-12 12a12 12 0 0 1 12-12M24 80a12 12 0 1 1 12 12a12 12 0 0 1-12-12m169.22 112H62.78l-13.92-83.48L81.79 149a8 8 0 0 0 6.21 3a8 8 0 0 0 1.08-.07a8 8 0 0 0 6.26-4.74l29.3-67.4a27 27 0 0 0 6.72 0l29.3 67.4a8 8 0 0 0 6.26 4.74a8 8 0 0 0 1.08.07a8 8 0 0 0 6.21-3l32.93-40.52ZM220 92a12 12 0 1 1 12-12a12 12 0 0 1-12 12" />
          </>
        ) : null}
        {tierId === 'diamond' ? (
          <>
            <path d="M240 104L128 224L80 104l48-64h56Z" opacity=".24" />
            <path d="m246 98.73l-56-64a8 8 0 0 0-6-2.73H72a8 8 0 0 0-6 2.73l-56 64a8 8 0 0 0 .17 10.73l112 120a8 8 0 0 0 11.7 0l112-120a8 8 0 0 0 .13-10.73M222.37 96H180l-36-48h36.37ZM74.58 112l30.13 75.33L34.41 112Zm89.6 0L128 202.46L91.82 112ZM96 96l32-42.67L160 96Zm85.42 16h40.17l-70.3 75.33ZM75.63 48H112L76 96H33.63Z" />
          </>
        ) : null}
      </svg>
    </span>
  )
}

/** Duotone Phosphor package glyph for in-kind / material donations */
function PackageDuotoneIcon() {
  return (
    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-gold)] bg-[rgba(255,208,38,0.1)] text-[var(--accent-gold-text)]">
      <svg
        aria-hidden="true"
        viewBox="0 0 256 256"
        className="size-6"
        fill="currentColor"
      >
        <path
          d="M128 129.09V232a8 8 0 0 1-3.84-1l-88-48.18a8 8 0 0 1-4.16-7V80.18a8 8 0 0 1 .7-3.25Z"
          opacity=".24"
        />
        <path d="m223.68 66.15l-88-48.15a15.88 15.88 0 0 0-15.36 0l-88 48.17a16 16 0 0 0-8.32 14v95.64a16 16 0 0 0 8.32 14l88 48.17a15.88 15.88 0 0 0 15.36 0l88-48.17a16 16 0 0 0 8.32-14V80.18a16 16 0 0 0-8.32-14.03M128 32l80.34 44l-29.77 16.3l-80.35-44Zm0 88L47.66 76l33.9-18.56l80.34 44ZM40 90l80 43.78v85.79l-80-43.75Zm176 85.78l-80 43.79v-85.75l32-17.51V152a8 8 0 0 0 16 0v-44.45L216 90v85.77Z" />
      </svg>
    </span>
  )
}

const CUSTOM_MAILTO_HREF = `mailto:${SPONSORSHIP_CONTENT.contactEmail}?subject=${encodeURIComponent(
  'FTC ARES 23438 — Custom Sponsorship / Material Donation'
)}&body=${encodeURIComponent(
  'Hi FTC ARES 23438,\n\nWe would like to propose a custom sponsorship or donate materials / physical items to the team:\n\n- What we would like to offer:\n- Any recognition or perks we would prefer:\n- Tax receipt needed? (Yes / No):\n'
)}`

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

const TIER_CARD_VARIANT: Record<SponsorshipTierId, string> = {
  bronze: 'ares-tier-card-bronze',
  silver: 'ares-tier-card-silver',
  gold: 'ares-tier-card-gold',
  diamond: 'ares-tier-card-diamond',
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
      toast.success('Email copied to clipboard', {
        id: 'ares-copy-email',
        description: SPONSORSHIP_CONTENT.contactEmail,
      })
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedEmail(false)
        copyTimerRef.current = null
      }, 2000)
    } catch {
      toast.info(`Email us at ${SPONSORSHIP_CONTENT.contactEmail}`, {
        id: 'ares-copy-email',
      })
    }
  }, [])

  return (
    <section
      id="sponsorships"
      aria-labelledby="sponsorships-heading"
      className="ares-sponsor-stage scroll-mt-[68px] border-t border-white/[0.08] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto flex max-w-[1360px] flex-col gap-16 px-4 sm:px-6 lg:gap-20 lg:px-10">
        {/* Section Header + Intro */}
        <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <h2
            id="sponsorships-heading"
            className="font-greek max-w-[20ch] text-3xl font-bold leading-tight tracking-[0.03em] text-[var(--ink-primary)] sm:text-5xl"
          >
            {SPONSORSHIP_CONTENT.heading}
          </h2>
          <p className="max-w-[54ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {SPONSORSHIP_CONTENT.intro}
          </p>
        </div>

        {/* Band 1: Sponsor Benefits (Open asymmetric editorial layout — no cramped boxes) */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-4 lg:col-span-4">
            <h3 className="font-greek text-2xl font-bold tracking-[0.03em] text-[var(--ink-primary)] sm:text-3xl">
              {SPONSORSHIP_CONTENT.benefitsHeading}
            </h3>
            <p className="max-w-[40ch] text-base leading-relaxed text-[var(--ink-secondary)]">
              {renderWithAresFont(SPONSORSHIP_CONTENT.benefitsIntro)}
            </p>
            <p className="mt-1 rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3 text-sm leading-relaxed text-[var(--ink-muted)]">
              {SPONSORSHIP_CONTENT.taxReceiptFootnote}
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 lg:col-span-8">
            {SPONSOR_BENEFITS.map((benefit) => (
              <li
                key={benefit.id}
                className="flex items-start gap-4 border-t border-white/[0.08] pt-5"
              >
                <BenefitDuotoneIcon icon={benefit.icon} />
                <div className="flex min-w-0 flex-col gap-1">
                  <h4 className="font-author text-base font-bold leading-snug text-[var(--ink-primary)]">
                    {benefit.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {renderWithAresFont(benefit.description)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Band 2: Cheaper 4-Tier Sponsorship Cards (Full-width, Linear/Devin inspired) */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="font-greek text-2xl font-bold tracking-[0.03em] text-[var(--ink-primary)] sm:text-3xl">
              {SPONSORSHIP_CONTENT.tableHeading}
            </h3>
            <p className="max-w-[52ch] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-right sm:text-base">
              {SPONSORSHIP_CONTENT.tableSubheading}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            {SPONSORSHIP_TIERS.map((tier) => (
              <article
                key={tier.id}
                className={clsx(
                  'ares-tier-card flex min-w-0 flex-col p-6',
                  TIER_CARD_VARIANT[tier.id]
                )}
              >
                {/* Card Header */}
                <div className="flex items-center gap-3">
                  <TierEmblem tierId={tier.id} color={tier.accentColor} />
                  <div className="min-w-0">
                    <h4
                      className="font-greek text-lg font-bold tracking-[0.04em]"
                      style={{ color: tier.accentColor }}
                    >
                      {tier.name}
                    </h4>
                    <p className="text-xs text-[var(--ink-muted)]">
                      {tier.tagline}
                    </p>
                  </div>
                </div>

                {/* Price Monument */}
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-author text-3xl font-bold tracking-tight tabular-nums text-[var(--ink-primary)]">
                    {tier.priceRange}
                  </span>
                </div>

                {/* Separator */}
                <div
                  role="separator"
                  className="my-5 h-px w-full bg-white/[0.08]"
                />

                {/* Included Perks Breakdown */}
                <dl className="flex flex-1 flex-col gap-3.5 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-[var(--ink-muted)]">Apparel space</dt>
                    <dd className="rounded-md bg-white/[0.05] px-2 py-0.5 font-semibold tabular-nums text-[var(--ink-primary)]">
                      {tier.apparelSpace}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-[var(--ink-muted)]">Banner space</dt>
                    <dd className="rounded-md bg-white/[0.05] px-2 py-0.5 font-semibold tabular-nums text-[var(--ink-primary)]">
                      {tier.bannerSpace}
                    </dd>
                  </div>

                  <div className="flex flex-col gap-0.5">
                    <dt className="text-xs text-[var(--ink-muted)]">
                      Social media post
                    </dt>
                    <dd className="font-medium leading-snug text-[var(--ink-primary)]">
                      {tier.socialMediaPost}
                    </dd>
                  </div>

                  <div className="flex flex-col gap-0.5">
                    <dt className="text-xs text-[var(--ink-muted)]">
                      Website space
                    </dt>
                    <dd className="font-medium leading-snug text-[var(--ink-primary)]">
                      {tier.websiteSpace}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-white/[0.07] pt-3">
                    <dt className="text-[var(--ink-muted)]">Robot sticker</dt>
                    <dd>
                      {tier.robotSticker ? (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-gold-text)]">
                          <Check
                            className="size-4 shrink-0"
                            strokeWidth={2.4}
                            aria-hidden="true"
                          />
                          <span>Included</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[var(--ink-muted)]">
                          <Minus
                            className="size-3.5 shrink-0"
                            strokeWidth={2}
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

        {/* Band 3: Custom Offers, Materials / Physical Donations & Direct Channels */}
        <div className="ares-custom-banner grid grid-cols-1 items-center gap-8 p-6 sm:p-8 xl:grid-cols-12 xl:gap-10 xl:p-10">
          {/* Left: Explicit No-Package-Required + Physical Materials Notice */}
          <div className="flex min-w-0 flex-col gap-5 xl:col-span-7">
            <div className="flex items-center gap-3.5">
              <PackageDuotoneIcon />
              <h3 className="font-switzer text-xl font-bold leading-snug tracking-tight text-[var(--ink-primary)] sm:text-2xl">
                {SPONSORSHIP_CONTENT.customOfferHeading}
              </h3>
            </div>

            <p className="max-w-[62ch] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {renderWithAresFont(SPONSORSHIP_CONTENT.customOfferNote)}
            </p>

            <div>
              <a
                href={CUSTOM_MAILTO_HREF}
                className="ares-touch-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[var(--ares-red)] px-5 py-2.5 text-sm font-bold text-[#FFFDF8] hover:bg-[#E02918]"
              >
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                <span>Send a Custom Offer Email</span>
                <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Direct Gmail & Instagram Contact Cards (Author font preserved) */}
          <div className="grid min-w-0 grid-cols-1 gap-3.5 lg:grid-cols-2 xl:col-span-5 xl:grid-cols-1">
            {/* Gmail Contact Channel */}
            <div className="group rounded-xl border border-white/10 bg-[#0C0908] p-4 transition-colors hover:border-[var(--border-gold)]">
              <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={`mailto:${SPONSORSHIP_CONTENT.contactEmail}`}
                  title={SPONSORSHIP_CONTENT.contactEmail}
                  className="flex min-w-0 flex-1 items-center gap-3"
                >
                  <GmailLogo />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[var(--ink-muted)]">
                      Email
                    </p>
                    <p className="break-words text-sm font-bold text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-gold-text)] sm:truncate sm:text-[15px]">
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
                  className="ares-touch-btn inline-flex min-h-[44px] w-full shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-bold tracking-[0.05em] uppercase text-[var(--ink-primary)] hover:border-[var(--border-gold)] hover:bg-[var(--ares-gold)] hover:text-[var(--ink-on-gold)] sm:w-auto"
                >
                  <span
                    className="icon-morph size-3.5 shrink-0"
                    aria-hidden="true"
                  >
                    <Copy
                      className="icon-morph-layer absolute size-3.5"
                      data-visible={!copiedEmail}
                      strokeWidth={2}
                    />
                    <Check
                      className="icon-morph-layer absolute size-3.5"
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
              className="ares-touch-btn group flex min-h-[44px] items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0C0908] p-4 hover:border-[var(--border-gold)]"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <InstagramLogo />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[var(--ink-muted)]">
                    Instagram
                  </p>
                  <p className="truncate text-base font-bold text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-gold-text)]">
                    {SPONSORSHIP_CONTENT.instagramHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="ares-icon-tr size-5 shrink-0 text-[var(--accent-orange-text)]"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
