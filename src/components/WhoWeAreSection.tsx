import { WHO_WE_ARE_CONTENT } from '../data/teamContent'

export function WhoWeAreSection() {
  const filledParagraphs = WHO_WE_ARE_CONTENT.editableParagraphs.filter(
    (paragraph) => paragraph.trim().length > 0
  )

  return (
    <section
      id="who-we-are"
      aria-labelledby="who-we-are-heading"
      className="relative z-10 scroll-mt-[68px] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="mb-10 border-b border-white/[0.14] pb-6 sm:mb-14">
          <h2
            id="who-we-are-heading"
            className="font-greek text-3xl font-bold tracking-[0.04em] text-[var(--ink-primary)] [text-shadow:0_2px_16px_rgba(4,8,16,0.92)] sm:text-5xl"
          >
            Who We Are
          </h2>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Team Group Photograph */}
          <figure className="lg:col-span-7">
            <div className="reticle-frame border border-[var(--border-strong)] bg-[#0B0A0C]/84 p-2.5 shadow-[var(--shadow-plate)] backdrop-blur-[3px] sm:p-3">
              <div className="overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-inset)]">
                <img
                  src="/images/team-group.png"
                  alt="All fifteen members of robotics team FTC ARES 23438 posing together in their black ARES team hoodies"
                  className="aspect-[1526/1019] w-full object-cover"
                  width={1526}
                  height={1019}
                />
              </div>
            </div>
          </figure>

          {/* Generous, open editable narrative zone */}
          <div className="lg:col-span-5">
            <div className="reticle-frame flex min-h-[380px] flex-col justify-between border border-[var(--border-strong)] bg-[#0B0A0C]/84 p-6 shadow-[var(--shadow-plate)] backdrop-blur-[3px] sm:min-h-[440px] sm:p-8 lg:min-h-[480px] lg:p-10">
              <div className="max-w-[65ch] space-y-6">
                <p className="text-lg leading-relaxed font-medium text-[var(--ink-primary)] sm:text-xl sm:leading-relaxed">
                  We are team{' '}
                  <span className="font-greek tracking-[0.04em] text-[var(--accent-gold-text)]">
                    Ares
                  </span>{' '}
                  in <em>FIRST</em>
                  <sup>®</sup>
                  {WHO_WE_ARE_CONTENT.leadSuffix}
                </p>

                {filledParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base leading-relaxed text-[var(--ink-secondary)]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-end border-t border-[var(--border-subtle)] pt-4">
                <span className="font-author text-sm font-medium text-white">
                  -From the 15 Members on ARES
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
