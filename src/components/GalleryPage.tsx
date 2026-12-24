import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import {
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Trophy,
} from 'lucide-react'
import clsx from 'clsx'
import {
  GALLERY_BAYER_CONFIG,
  GALLERY_EVENT,
  GALLERY_PHOTOS,
} from '../data/galleryContent'
import { GalleryBayerBackdrop } from './GalleryBayerBackdrop'

export function GalleryPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [renderedIndex, setRenderedIndex] = useState<number>(0)
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([])
  const lastOpenedIndexRef = useRef<number | null>(null)

  const isOpen = selectedIndex !== null
  const activePhoto = GALLERY_PHOTOS[renderedIndex]

  const closeLightbox = useCallback((restoreFocus = false) => {
    const returnIdx = lastOpenedIndexRef.current
    setSelectedIndex(null)
    if (restoreFocus && returnIdx !== null) {
      window.requestAnimationFrame(() => {
        triggerRefs.current[returnIdx]?.focus()
      })
    }
  }, [])

  const showPrevious = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null
      const next = (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
      setRenderedIndex(next)
      return next
    })
  }, [])

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null
      const next = (prev + 1) % GALLERY_PHOTOS.length
      setRenderedIndex(next)
      return next
    })
  }, [])

  const openLightbox = (index: number) => {
    lastOpenedIndexRef.current = index
    setRenderedIndex(index)
    setSelectedIndex(index)
  }

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeLightbox(true)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        showPrevious()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        showNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, closeLightbox, showPrevious, showNext])

  return (
    <section
      id="gallery-main"
      aria-labelledby="gallery-heading"
      className="relative isolate min-h-[calc(100svh-68px)] overflow-x-clip bg-[var(--bg-void)] py-12 sm:py-16 lg:py-20"
    >
      {/* Native WebGL ordered Bayer-dithered risograph flow-field background */}
      <GalleryBayerBackdrop {...GALLERY_BAYER_CONFIG} />

      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Quiet, natural editorial header — crisp foreground contrast over animated risograph backdrop */}
        <header className="mb-8 [text-shadow:0_1px_12px_rgba(7,6,6,0.9)] sm:mb-10">
          <h1
            id="gallery-heading"
            className="font-greek text-3xl font-black leading-[1.06] tracking-[0.04em] text-[var(--ink-primary)] sm:text-5xl lg:text-[3.5rem]"
          >
            <span>ARES</span>{' '}
            <span className="tabular-nums text-[var(--ares-orange)]">
              23438
            </span>{' '}
            <span>GALLERY</span>
          </h1>

          <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-[#E3D5C3]">
            Images from our first competition as a Rookie Team
          </p>

          {/* Natural, unboxed metadata bar — one icon family, one size, one stroke, strong contrast over dither ink */}
          <div className="mt-6 flex flex-col gap-3 border-y border-white/[0.14] bg-[#070606]/55 px-3 py-3.5 backdrop-blur-[2px] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-y-2.5 sm:px-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm">
              <span className="inline-flex items-center gap-2 font-medium text-[var(--ink-primary)]">
                <Trophy
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#CDBEA9]"
                  strokeWidth={1.65}
                />
                <span>{GALLERY_EVENT.eventName}</span>
              </span>

              <span
                aria-hidden="true"
                className="hidden h-3.5 w-px bg-white/[0.18] sm:inline-block"
              />

              <span className="inline-flex items-center gap-2 text-[#E3D5C3]">
                <Calendar
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#CDBEA9]"
                  strokeWidth={1.65}
                />
                <time
                  dateTime="2026-12-19"
                  className="tabular-nums font-medium text-[var(--ink-primary)]"
                >
                  {GALLERY_EVENT.date}
                </time>
              </span>

              <span
                aria-hidden="true"
                className="hidden h-3.5 w-px bg-white/[0.18] sm:inline-block"
              />

              <span className="inline-flex items-center gap-2 text-[#E3D5C3]">
                <MapPin
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#CDBEA9]"
                  strokeWidth={1.65}
                />
                <span>{GALLERY_EVENT.location}</span>
              </span>
            </div>

            <span className="inline-flex items-center gap-2 text-sm text-[#CDBEA9]">
              <Camera
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[#CDBEA9]"
                strokeWidth={1.65}
              />
              <span className="tabular-nums">
                {GALLERY_PHOTOS.length} photos
              </span>
            </span>
          </div>
        </header>

        {/* Aspect-Ratio Interlocking Full-Width Bento Photo Collage */}
        <div className="gallery-bento-grid grid grid-flow-dense grid-cols-2 auto-rows-[132px] gap-2 sm:auto-rows-[168px] sm:gap-2.5 md:grid-cols-4 md:auto-rows-[132px] lg:auto-rows-[176px] xl:auto-rows-[206px]">
          {GALLERY_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              ref={(el) => {
                triggerRefs.current[index] = el
              }}
              type="button"
              onClick={() => openLightbox(index)}
              aria-label={`View photo ${index + 1} of ${GALLERY_PHOTOS.length}: ${photo.alt}`}
              style={
                {
                  '--g-col': photo.col,
                  '--g-row': photo.row,
                } as CSSProperties
              }
              className={clsx(
                'gallery-bento-tile group relative block h-full w-full overflow-hidden border border-white/[0.07] bg-[var(--bg-surface)] text-left transition-colors duration-200 hover:border-white/[0.24] focus:outline-none focus-visible:outline-none',
                photo.mobileSpan
              )}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                decoding="async"
                className={clsx(
                  'ares-img-zoom block h-full w-full object-cover',
                  photo.focalClass ?? 'object-center'
                )}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Interruptible Fullscreen Lightbox */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Full size competition photograph"
        aria-hidden={!isOpen}
        inert={!isOpen}
        data-open={isOpen}
        onClick={() => closeLightbox(false)}
        className="gallery-lightbox fixed inset-0 z-[70] flex flex-col justify-between bg-[#070606]/95 p-4 backdrop-blur-md sm:p-6"
      >
        {/* Top bar: quiet event metadata */}
        <div
          className="mx-auto flex w-full max-w-[1360px] items-center justify-between gap-4"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[var(--ink-primary)] sm:text-base">
              {GALLERY_EVENT.eventName}
            </p>
            <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-xs text-[var(--ink-muted)] sm:text-sm">
              <span className="tabular-nums">{GALLERY_EVENT.date}</span>
              <span>{GALLERY_EVENT.location}</span>
            </p>
          </div>
        </div>

        {/* Center stage with Previous / Image / Next */}
        <div className="relative mx-auto flex min-h-0 w-full max-w-[1360px] flex-1 items-center justify-center gap-3 py-4 sm:gap-6">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              showPrevious()
            }}
            aria-label="Previous photo"
            className="ares-btn flex h-11 w-11 shrink-0 items-center justify-center border border-white/[0.12] bg-[var(--bg-surface)]/90 text-[var(--ink-primary)] hover:border-white/[0.3] sm:h-12 sm:w-12"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
          </button>

          {activePhoto && (
            <div
              className="flex max-h-full max-w-full items-center justify-center"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                width={activePhoto.width}
                height={activePhoto.height}
                className="block max-h-[82vh] w-auto max-w-[calc(100vw-136px)] object-contain shadow-[0_24px_60px_rgba(0,0,0,0.85)] sm:max-w-[calc(100vw-180px)]"
              />
            </div>
          )}

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              showNext()
            }}
            aria-label="Next photo"
            className="ares-btn flex h-11 w-11 shrink-0 items-center justify-center border border-white/[0.12] bg-[var(--bg-surface)]/90 text-[var(--ink-primary)] hover:border-white/[0.3] sm:h-12 sm:w-12"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </section>
  )
}
