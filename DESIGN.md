---
name: FTC ARES 23438
description: Hellenic engineering telemetry showcase for FIRST Tech Challenge robotics team FTC ARES 23438.
colors:
  ares-crimson: "#E03422"
  ares-crimson-deep: "#C62818"
  ares-crimson-text: "#FF6B57"
  daylight-crimson: "#B91C1C"
  signal-orange: "#F26A1B"
  signal-orange-text: "#FF8C42"
  daylight-orange: "#C2410C"
  attic-gold: "#F5C518"
  attic-gold-text: "#F7CE3E"
  daylight-ochre: "#9A4307"
  obsidian-void: "#0B0908"
  carbon-surface: "#14100E"
  carbon-elevated: "#1D1714"
  carbon-inset: "#0F0C0A"
  parchment-ink: "#F7EFE2"
  warm-ash: "#C8B9A8"
  muted-bronze: "#A49483"
  ivory-pure: "#FFFDF8"
  daylight-parchment: "#FAF4E8"
  daylight-linen: "#F2E9D9"
  daylight-obsidian: "#1A120D"
  daylight-umber: "#4D3D32"
typography:
  display:
    fontFamily: "Cinzel, Georgia, \"Times New Roman\", serif"
    fontSize: "clamp(2.05rem, 6vw, 5.5rem)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0.04em"
  headline:
    fontFamily: "Cinzel, Georgia, \"Times New Roman\", serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0.03em"
  title:
    fontFamily: "Cinzel, Georgia, \"Times New Roman\", serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.02em"
  title-compact:
    fontFamily: "Cinzel, Georgia, \"Times New Roman\", serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.375
    letterSpacing: "0.02em"
  body-lead:
    fontFamily: "Archivo, system-ui, -apple-system, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.625
    letterSpacing: "0em"
  body:
    fontFamily: "Archivo, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  body-sm:
    fontFamily: "Archivo, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  label:
    fontFamily: "Archivo, system-ui, -apple-system, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.33
    letterSpacing: "0.08em"
    fontFeature: "\"tnum\" on"
rounded:
  none: "0px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  2xl: "48px"
  topbar: "68px"
  section-sm: "80px"
  section-lg: "128px"
  container-max: "1360px"
components:
  topbar:
    backgroundColor: "rgba(11, 9, 8, 0.94)"
    textColor: "{colors.parchment-ink}"
    height: "68px"
    padding: "0px 40px"
  button-primary:
    backgroundColor: "{colors.ares-crimson}"
    textColor: "{colors.ivory-pure}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "14px 28px"
  button-primary-hover:
    backgroundColor: "{colors.ares-crimson-deep}"
  button-secondary:
    backgroundColor: "rgba(242, 106, 27, 0.16)"
    textColor: "{colors.attic-gold-text}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "14px 24px"
  button-secondary-hover:
    backgroundColor: "rgba(245, 197, 24, 0.14)"
  button-topbar-cta:
    backgroundColor: "{colors.parchment-ink}"
    textColor: "{colors.obsidian-void}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  button-topbar-cta-hover:
    backgroundColor: "{colors.ivory-pure}"
  chip-filter:
    backgroundColor: "{colors.obsidian-void}"
    textColor: "{colors.warm-ash}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "8px 12px"
  chip-filter-active:
    backgroundColor: "{colors.attic-gold}"
    textColor: "{colors.obsidian-void}"
  card-telemetry:
    backgroundColor: "{colors.carbon-surface}"
    textColor: "{colors.parchment-ink}"
    rounded: "{rounded.none}"
    padding: "16px"
  card-telemetry-active:
    backgroundColor: "{colors.carbon-elevated}"
  card-roster:
    backgroundColor: "{colors.obsidian-void}"
    textColor: "{colors.parchment-ink}"
    rounded: "{rounded.none}"
    padding: "8px"
  input-field:
    backgroundColor: "{colors.carbon-surface}"
    textColor: "{colors.parchment-ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: "10px 14px"
  target-pin:
    backgroundColor: "rgba(11, 9, 8, 0.85)"
    rounded: "{rounded.full}"
    size: "28px"
---

# Design System: FTC ARES 23438

## Overview

**Creative North Star: "The Hellenic Telemetry Arena"**

FTC ARES 23438 presents a 15-student *FIRST*® Tech Challenge robotics team inside a calibrated engineering arena where ancient Greek monumentality meets precision hardware instrumentation. Warm obsidian vacuum surfaces (`#0B0908`) and carbon telemetry plates (`#14100E`) let real team photographs, studio portraits, and the actual competition robot carry the visual weight, framed by razor-thin corner reticles and concentric red, orange, and gold detector rings.

Every visual decision serves two live audiences without splitting the experience: prospective sponsors assessing engineering seriousness before starting a bespoke partnership conversation, and FTC alliance scouts inspecting how the robot intakes, transfers, and launches game elements. An optional Daylight Parchment polarity (`#FAF4E8`) keeps the same architectural contrast and *FIRST*® logo compliance in bright pit lighting while holding the persistent navigation bar anchored in dark obsidian.

The system explicitly rejects generic school-club templates, SaaS gradient pills, glowing neon borders, stock robotics imagery, fabricated accolades, and tiered bronze/silver/gold sponsorship pricing tables.

**Key Characteristics:**
- **Obsidian Forge Triad:** Warm obsidian and carbon grounds energized solely by ARES Crimson, Signal Orange, and Attic Gold hardware tracks and reticle ticks.
- **Chiseled Greek & Technical Pair:** Self-hosted `Cinzel` display capitals anchored by crisp `Archivo` prose and tabular numerals for counts, stages, and team numbers.
- **Sharp Instrument Geometry:** Zero-radius architectural plates (`0px`) with L-bracket corner reticles, reserving circular geometry (`9999px`) strictly for orbital crests and hardware target pins.
- **Track-Isolation Inspection:** Hovering, focusing, or clicking any robot subsystem isolates its leader arrow, hardware pin, and readout strip while dimming sibling tracks.
- **Bespoke Sponsorship Architecture:** Ruled impact storytelling beside an open custom-offer composer with zero package grids or fixed tier tables.

## Colors

Warm obsidian vacuum and carbon surfaces hold the stage quiet so ARES's red, orange, and gold emblem triad reads like calibrated instrument channels, paired with a Daylight Parchment mode that preserves contrast and logo polarity.

### Primary
- **ARES Crimson** (`#E03422`): Primary action fill (`Reach Out to Sponsor`, `Send Offer via Email`), Topbar active section indicator bar, flywheel shooter and side-servo telemetry tracks, and programmer top-edge roster bars.
- **ARES Crimson Deep** (`#C62818`): Hover fill for primary crimson CTAs.
- **ARES Crimson Text** (`#FF6B57`): High-contrast crimson register for small labels, subsystem tags (`STAGE 3 · LAUNCH`), and inline narrative highlights on dark surfaces.
- **Daylight Crimson** (`#B91C1C`): Primary crimson track and action fill in Daylight Parchment mode (paired with `#991B1B` text accents and `rgba(185, 28, 28, 0.1)` soft washes).

### Secondary
- **Signal Orange** (`#F26A1B`): Hero team numeral (`23438`), active ground intake and Mecanum drivetrain tracks, engineer top-edge roster bars, bottom-right reticle corner ticks, caret color, and hover accents.
- **Signal Orange Text** (`#FF8C42`): High-contrast orange register for student roles, subsystem tags (`STAGE 1 · ACQUIRE`, `MOBILITY`), and inline code/path callouts on dark surfaces.
- **Daylight Orange** (`#C2410C`): Secondary orange track and border accent in Daylight Parchment mode (paired with `#B43D0A` text accents and `rgba(194, 65, 12, 0.12)` soft washes).

### Tertiary
- **Attic Gold** (`#F5C518`): Global keyboard focus ring (`2px`), hero crest collar, top-left reticle corner ticks, active filter chip fill (`All`, `All Tracks`), transfer and REV hub tracks, and captain/outreach/documenter roster accents.
- **Attic Gold Text** (`#F7CE3E`): High-contrast gold register for captain role labels, secondary button labels, header telemetry metadata, and hero scroll-split cues on dark surfaces.
- **Daylight Ochre** (`#9A4307`): Tertiary gold replacement and active filter chip fill in Daylight Parchment mode (paired with `#8A3B06` text accents, `#FFFDF8` chip ink and count ink for 6.52:1 WCAG AA contrast, and `rgba(154, 67, 7, 0.12)` soft washes).

### Neutral
- **Obsidian Void** (`#0B0908`): Default page ground (`Hero`, `Who We Are`, `Our Robot`, `Footer`), roster card fill, inactive filter chip background, arrow contrast backing halo, and ink over Attic Gold fills.
- **Carbon Surface** (`#14100E`): Alternating section ground (`Meet the Team`, `Sponsorships`), telemetry callout card background, media plate frame, and form input fill.
- **Carbon Elevated** (`#1D1714`): Focused robot subsystem cards, selected track pills, and Sonner notification toasts.
- **Carbon Inset** (`#0F0C0A`): Recessed backing wells behind the group photograph and individual portrait frames.
- **Parchment Ink** (`#F7EFE2`): Primary dark-mode typography and the Topbar cream `Sponsor us!` CTA fill.
- **Warm Ash** (`#C8B9A8`): Secondary body copy, card descriptions, and idle filter labels on dark surfaces.
- **Muted Bronze** (`#A49483`): Captions, legal trademark footer copy, form placeholders, and quiet telemetry counters on dark surfaces.
- **Ivory Pure** (`#FFFDF8`): High-contrast text on ARES Crimson buttons, Topbar CTA hover fill, and Daylight Parchment elevated cards plus active chip text (`--ink-on-gold` and `--ink-on-gold-muted`).
- **Daylight Parchment** (`#FAF4E8`): Light-mode page ground (`data-theme="light"`), paired with **Daylight Linen** (`#F2E9D9`) secondary sections, `#EAE0CD` recessed photo wells, **Daylight Obsidian** (`#1A120D`) primary ink, **Daylight Umber** (`#4D3D32`) secondary body copy, and `#6C594B` muted captions.
- **Structural Hairlines & Washes:** Default borders use translucent warm ink (`rgba(247, 239, 226, 0.12)` dark / `rgba(28, 19, 14, 0.14)` light), strong borders double opacity (`0.24` / `0.28`), focal reticle borders use tinted gold (`rgba(245, 197, 24, 0.34)` / `rgba(161, 98, 7, 0.35)`), and the persistent Topbar stays locked in dark translucent obsidian (`rgba(11, 9, 8, 0.94)` dark / `rgba(14, 11, 10, 0.96)` light) across both themes.

### Named Rules

**The Obsidian Forge Triad Rule.** Anchor every layout in warm obsidian (`#0B0908`) and carbon (`#14100E`) grounds (or warm parchment `#FAF4E8` and linen `#F2E9D9` in daylight mode) and deploy ARES Crimson (`#E03422`), Signal Orange (`#F26A1B`), and Attic Gold (`#F5C518`) strictly as purposeful hardware tracks, focal reticles, and primary action triggers. Small text never reuses raw saturated fills on dark panels; it routes exclusively through the dedicated AA-safe text registers (`#FF6B57`, `#FF8C42`, `#F7CE3E` on dark; `#991B1B`, `#B43D0A`, `#8A3B06` on light) so legibility stays above 4.5:1.

**The Polarity-Safe Emblem Rule.** Official *FIRST*® Tech Challenge logos must always switch polarity with the active surface: full-color reverse (`ftc-logo-reverse.png`) on Obsidian Arena grounds and full-color standard (`ftc-logo-light.png`) on Daylight Parchment grounds. Render the horizontal emblem at a minimum `60px` digital height (`60px`–`64px`) inside unobstructed clear space (`16px` horizontal, `8px` vertical minimum padding) with no surrounding border, card, badge, tint, rotation, or crop, and format *FIRST*® in italic ALL CAPS with `®` on first reference.

## Typography

**Display Font:** `Cinzel` (`400–900` self-hosted variable `.woff2`, fallback `Georgia, "Times New Roman", serif`). Chiseled Hellenic serif capitals give team identity, section headings, and hardware names architectural permanence without sliding into decorative fantasy.

**Body & UI Font:** `Archivo` (`100–900` self-hosted variable `.woff2`, fallback `system-ui, -apple-system, sans-serif`). A tight, engineered neo-grotesk that stays crisp across dense robot subsystem descriptions, form controls, filter counters, and mobile viewports.

### Hierarchy
- **Display** (900, fluid `clamp(2.05rem, 6vw, 5.5rem)`, line-height `1`, tracking `0.04em`): Exclusively for the scroll-splitting hero monument `FTC ARES 23438`, pairing `Parchment Ink` for the team name and `Signal Orange` with tabular numerals for the team number.
- **Headline** (700, `3rem` / 48px desktop, `1.875rem` / 30px mobile, line-height `1`–`1.25`, tracking `0.03em`): Top-level section headings (`Who We Are`, `Meet the Team`, `Our Robot`, `Why Sponsorships Will Benefit Us As a Team`) anchored above hairline section dividers.
- **Title** (700, `1.5rem` / 24px desktop, `1.25rem` / 20px mobile, line-height `1.25`, tracking `0.02em`–`0.12em`): Topbar `Ares` wordmark (`0.12em` tracking), sponsorship panel heading (`Bring Your Own Offer`), and focused robot readout titles.
- **Title Compact** (700, `1rem` / 16px, line-height `1.375`, tracking `0.02em`): Individual 15-member roster names, robot subsystem callout titles, and `1.125rem` (18px) editorial sponsorship impact titles.
- **Body Lead** (500, `1.25rem`–`1.5rem` / 20px–24px, line-height `1.625`, measure `58ch`–`65ch`): Opening narrative statements in Hero, Who We Are, and Sponsorships.
- **Body** (400, `1rem` / 16px, line-height `1.625`, measure `58ch`–`75ch`): Standard descriptive paragraphs, section intros, and expanded engineering readouts.
- **Body Small** (400, `0.875rem` / 14px, line-height `1.55`): Compact desktop robot callout summaries (`13.5px`), form inputs, Topbar navigation items (`600` weight), and mobile card explanations.
- **Label / Telemetry** (700, `0.75rem` / 12px or `11px` uppercase tags, line-height `1.33`, tracking `0.05em`–`0.16em`, `tabular-nums`): Role filter chips with live member counts, subsystem track pills, stage classifications (`STAGE 1 · ACQUIRE`), form labels, and CTA button text (`14px` bold uppercase).

### Named Rules

**The Chiseled Display & Tabular Instrument Rule.** Reserve `Cinzel` strictly for architectural landmarks—team wordmarks, display titles, section headings, and card/callout titles—with `text-wrap: balance` preventing ragged line breaks. Keep all prose, controls, form inputs, and telemetry tags in `Archivo`, and enable `font-variant-numeric: tabular-nums` on team numbers (`23438`), filter counts, numbered mobile target pins, and stage metadata so alignment never shifts during scrolling or filtering.

## Layout

The showcase runs as a single vertical narrative anchored by a fixed `68px` Topbar (`scroll-mt-[68px]` on every section anchor and `pt-[68px]` on `<main>`). Every section centers within a `1360px` maximum container with responsive horizontal gutters (`16px` mobile, `24px` at `640px`, `40px` at `1024px+`) and rhythmic vertical breathing room (`80px` mobile, `112px` at `640px`, `128px` at `1024px+`).

- **Alternating Surface Cadence:** Sections alternate between deep vacuum grounds (`--bg-void` with a `28px` micro-dot detector texture `.arena-grid-bg` on Hero and Our Robot; clean `--bg-void` on Who We Are and Footer) and carbon panel grounds (`--bg-surface` with a `56px` architectural hairline mesh `.arena-mesh-bg` on Meet the Team and Sponsorships), separated by `1px` `--border-subtle` horizontal rules.
- **Hero Stage (`min-h-[calc(100svh-68px)]`):** Full-viewport flex column distributing the central crest/title/CTA monument above a 3-column bottom telemetry rail (`Intake / Transfer / Shooter` shortcuts left, scroll-split cue center, unboxed *FIRST*® logo right).
- **Editorial Two-Column Splits (`Who We Are` & `Sponsorships`):** 12-column desktop grids (`lg:grid-cols-12`, `40px`–`48px` gap) pairing a `7`-column primary proof or impact column with a `5`-column narrative canvas or partnership composer.
- **Roster Matrix (`Meet the Team`):** Dense portrait grid stepping from `2` columns on mobile to `3` at `640px` and `5` at `1024px+` (`16px`–`20px` gap) so all 15 team members form a balanced `5 × 3` showcase at desktop width.
- **Interactive Telemetry Schematic (`Our Robot`):** Three-column desktop stage (`270px | 1fr | 270px` at `1024px`, widening to `310px | 1fr | 310px` at `1280px` with `32px`–`40px` gaps) flanking the centered `540px`-max robot photograph with dynamic SVG leader arrows. Below `1024px`, the stage collapses cleanly to a single centered robot plate with numbered `32px` pins above a `1`-to-`2`-column card list.
- **Breakpoints:** Standard responsive steps at `sm` (`640px`), `md` (`768px`), `lg` (`1024px`—Topbar nav reveal, 5-col roster, desktop arrow schematic), and `xl` (`1280px`—expanded schematic wings).

### Named Rules

**The Zero-Packages Partnership Rule.** Present sponsorship exclusively as an open, two-column editorial conversation: ruled narrative impact areas on the left explaining how funding and donated resources accelerate engineering, paired with a direct custom-offer email bar and composer on the right. Never introduce sponsorship tier grids, bronze/silver/gold packages, pricing matrices, or transactional benefit tables anywhere in the system.

## Elevation & Depth

Depth relies on three-step tonal layering (`--bg-void` → `--bg-surface` → `--bg-elevated`, plus recessed `--bg-inset` photo wells) combined with `1px` crisp hairlines and a single restrained directional plate shadow—never flat hard-offset shadows or glowing colored drop-shadows.

**Shadow Vocabulary**
- **Plate Shadow (Obsidian Arena):** `0 18px 40px -16px rgba(0, 0, 0, 0.72), 0 4px 12px -4px rgba(0, 0, 0, 0.45)` (`--shadow-plate`) — Grounds primary crimson CTAs, the hero crest reticle, reticle-framed photo plates, roster cards, focused robot callout cards, and the sponsorship composer panel.
- **Plate Shadow (Daylight Parchment):** `0 18px 36px -16px rgba(34, 21, 12, 0.18), 0 4px 12px -4px rgba(34, 21, 12, 0.08)` (`--shadow-plate` under `[data-theme="light"]`) — Warm umber-tinted lift matching parchment paper without muddy gray fringes.
- **Portrait Mat Inset:** `inset 0 0 0 1px rgba(11, 9, 8, 0.22), inset 0 -18px 24px -16px rgba(11, 9, 8, 0.55)` — Subtle interior edge vignette anchoring bright white-walled student portraits cleanly into obsidian cards.
- **Arrow Contrast Halo:** An underlying `5px` (`6.5px` when focused) `#0B0908` stroke at `82%` opacity sits directly behind every `2px` (`2.75px` focused) colored SVG leader arrow so vector callouts cut crisply across metallic aluminum channels and bright orange surgical bands.

### Named Rules

**The Track-Isolation Depth Rule.** Communicate interactive focus in robotics schematics through selective attenuation rather than popups or heavy modals: selecting, hovering, or focusing a subsystem promotes its callout card to `--bg-elevated` with a gold border and `--shadow-plate`, thickens its leader arrow (`2.75px` over a `6.5px` obsidian halo), scales its hardware target pin to `1.25×`, and updates the synchronized readout strip while dimming non-selected cards (`45%` opacity), inactive pins (`30%`), and inactive arrows (`18%`).

## Shapes

Architectural precision dominates the entire site: every container, button, filter chip, input field, mobile sheet, and toast notification uses razor-sharp `0px` corners (`rounded-none`).

- **Reticle Corner Ticks (`.reticle-frame`):** Signature framing language on featured proof plates (group photo, story canvas, robot photo stage, sponsorship composer). Pseudo-elements draw `16px × 16px` L-brackets overhanging the frame edge by `1px`—`2px` Attic Gold top-left and `2px` Signal Orange bottom-right.
- **Reserved Circular Optics (`9999px`):** Full-circle geometry is used exclusively for two precision radial devices—the hero crest forge reticle (`128px`–`160px` circle with a `-10px` dashed orange outer orbit) and interactive hardware target pins mounted directly on the robot photograph (`28px` desktop hit target / `20px` double-ring reticle; `32px` mobile numbered pin).
- **Discipline Indicator Geometry:** Square `8px × 8px` (`h-2 w-2`) swatches tag subsystem tracks and mobile active nav states, `10px × 10px` squares lead sponsorship impact rows, and `2px` top-edge accent rules paired with vertical stacked telemetry bars (`10px` colored + `6px` hairline) classify student disciplines on roster cards.

## Components

### Persistent Topbar
An obsidian control bridge anchored to the top viewport edge across both themes, modeled directly on the team's `Topbar.png` anatomy.
- **Shape & Layout:** Full-width `68px` height, `0px` corners, `1px` bottom border (`--topbar-border`), `backdrop-filter: blur(12px)`, `rgba(11, 9, 8, 0.94)` dark / `rgba(14, 11, 10, 0.96)` light.
- **Anatomy:** Left button pairs the `40px`-tall ARES crest with `Cinzel` `Ares` wordmark; center `<nav>` (`lg+`) houses 5 text buttons (`Hero`, `Who We Are`, `Meet the Team`, `Our Robot`, `Sponsorships`, `14px` semibold, `8px 14px` padding) with a `2.5px` ARES Crimson bottom bar scaling `scaleX(0 → 1)` on active scroll position; right cluster pairs a `40px × 40px` framed gold theme toggle (`border-white/15`, `Sun`/`Moon` icon) with the cream `Sponsor us!` CTA and a `40px × 40px` mobile drawer toggle (`< lg`).
- **States:** Links transition from `#B5A696` to `#F7EFE2` on hover; active section sets `aria-current="location"` and reveals the crimson underline (`200ms` `--ease-out`); mobile drawer closes on `Escape` or link selection.

### Buttons (Primary, Secondary, Topbar CTA & Utility)
Tactile, zero-radius triggers with immediate physical depression (`scale(0.97)` over `150ms` `--ease-out` via `.ares-btn`).
- **Primary Crimson CTA (`Reach Out to Sponsor`, `Send Offer via Email`):** `0px` radius, ARES Crimson fill (`#E03422`), `1px` Attic Gold border (`--ares-gold`), Ivory Pure (`#FFFDF8`) `14px` bold uppercase text (`0.04em` tracking), `14px 28px` padding (hero) or `12px 20px` (form), `--shadow-plate`. Hover darkens to `#C62818`; focus shows `2px` Attic Gold ring (`3px` offset).
- **Secondary Telemetry CTA (`Inspect Our Robot`):** `0px` radius, `rgba(242, 106, 27, 0.16)` orange wash fill, `1px` `--border-gold`, Attic Gold Text (`#F7CE3E`), `14px 24px` padding. Hover shifts to `rgba(245, 197, 24, 0.14)` and solid `--ares-gold` border.
- **Topbar Cream CTA (`Sponsor us!`):** `0px` radius, Parchment Ink (`#F7EFE2`) fill, Obsidian Void (`#0B0908`) `14px` bold text with `ArrowUpRight` icon, `10px 16px` padding; hover brightens to `#FFFDF8`.
- **Ghost Utility Buttons (`Copy Email`, `Copy Draft`, `Show All 6 Subsystems`):** `0px` radius, transparent or `--bg-surface` fill, `1px` `--border-strong`, `6px 12px` to `12px 16px` padding, `12px` bold uppercase text; hover shifts border to `--ares-gold` or `--ares-orange`.

### Discipline & Track Filter Chips
Compact uppercase toggle switches driving zero-latency roster filtering (`Meet the Team`) and robot track isolation (`Our Robot`).
- **Shape & Padding:** `0px` radius, `8px 12px` padding (`px-3 py-2`), `12px` bold uppercase `Archivo` with `tabular-nums` counts or `8px` square track color swatches.
- **States:** Idle chips sit on `--bg-void` or `--bg-surface` with `--border-subtle` and `--ink-secondary`; hover highlights border (`--ares-orange` or `--border-strong`) and text (`--ink-primary`); selected primary filter switches to solid `--ares-gold` fill with `--ink-on-gold` text and `aria-pressed="true"`, while an isolated subsystem chip highlights with `--bg-elevated` and `--ink-primary` border.

### Roster Portrait Card
A carbon-framed student dossier uniting studio photography with role-coded telemetry accents.
- **Shape & Padding:** `0px` radius, `8px` outer padding (`p-2`), `--bg-void` background, `1px` `--border-subtle` perimeter with a `2px` role-colored top border (`--ares-gold` Captains/Documenters/Outreach, `--ares-red` Programmers, `--ares-orange` Engineers), `--shadow-plate`.
- **Anatomy:** `3:4` recessed `--bg-inset` portrait frame with `object-cover object-top` cropping and interior vignette mat; below sits `Cinzel` member name (`15px`–`16px` bold), uppercase role string (`12px` bold in gold for Captains, orange for others), and a two-bar vertical accent notch on the right.
- **States:** On fine-pointer hover devices (`@media (hover: hover) and (pointer: fine)`), the card lifts `-2px` (`220ms` `--ease-out`) and the portrait zooms gently to `scale(1.03)` (`300ms`).

### Interactive Robot Subsystem Schematic (Signature Component)
A live-measured vector overlay coupling six hardware callout cards directly to exact `(targetX%, targetY%)` coordinates on the competition robot photograph.
- **Callout Cards:** `0px` radius, `16px` padding, `--bg-surface`, `1px` `--border-subtle`, `Cinzel` subsystem name, square `8px` tone swatch, uppercase `11px` stage tag, and `13.5px` summary. On hover/focus/select, elevates to `--bg-elevated` with `--ares-gold` border and `--shadow-plate`; non-selected siblings dim to `45%` opacity.
- **Leader Arrows & Target Pins:** `ResizeObserver`-measured elbow paths leave each card edge horizontally by `30px` before angling directly to `11px` short of the circular (`9999px`) `28px` hardware pin. Arrows pair an obsidian contrast halo (`5px`/`6.5px`) under a `2px`/`2.75px` ARES triad vector ending in a sharp polygon arrowhead. Mobile replaces arrows with numbered `32px` circular pins (`1`–`6`) synced to a two-column card grid.
- **Synchronized Readout Strip:** Full-width `--bg-surface` bar beneath the stage (`20px`–`24px` padding) displaying either the end-to-end `Intake → Transfer → Shooter` overview or the focused subsystem's complete editable technical description and reset trigger.

### Scroll-Splitting Hero Monument (Signature Component)
A full-viewport collider backdrop that physically separates `FTC ARES` and `23438` outside opposite viewport boundaries on scroll.
- **Backdrop Geometry:** `1440 × 860` non-interactive SVG rendering datum crosshairs, five concentric detector shells (`r=184` crimson to `r=620`), `72` polar degree ticks, `15` radial segmented calorimeter bar towers, and curved collision trajectories scaling gently (`1 → 1.06`) on scroll.
- **Kinetic Title & Reduced Motion:** `useScroll` + `useTransform` translate `FTC ARES` from `0vw → -82vw` and `23438` from `0vw → +82vw` over the first `55%` of hero scroll while fading smoothly; `useReducedMotion()` locks transforms to `0vw` and opacity to `1` when reduced motion is requested.

### Bespoke Sponsorship Offer Composer & Inputs
An honest, serverless outreach form that builds a pre-filled `mailto:` draft or clipboard message without requiring a backend.
- **Panel:** `reticle-frame` plate (`0px` radius, `24px`–`32px` padding, `--bg-void`, `1px` `--border-gold`, `--shadow-plate`) containing the direct email bar with one-click copy feedback (`Copy` → `Check`) and three vertically stacked inputs (`Company or Organization`, `Your Name`, `Your Proposed Offer or Resources`).
- **Inputs & Textarea:** `0px` radius, `10px 14px` padding, `--bg-surface`, `1px` `--border-subtle`, `14px` `Archivo` text, `--ink-muted` placeholders, `12px` bold uppercase labels above each field. Focus highlights the border to `--ares-gold` with `--ares-orange` caret; actions trigger `mailto:` or copy the full draft with zero-radius Sonner toast confirmation (`borderRadius: 0px`, `1px solid var(--border-gold)`, `--bg-elevated`).

## Do's and Don'ts

### Do:
- **Do** anchor obsidian surfaces in `#0B0908`, `#14100E`, and `#1D1714` (or daylight parchment `#FAF4E8` and `#F2E9D9`) and restrict brand color to the ARES crimson (`#E03422`), orange (`#F26A1B`), and gold (`#F5C518`) triad.
- **Do** use the AA-safe text registers (`#FF6B57`, `#FF8C42`, `#F7CE3E` on dark; `#991B1B`, `#B43D0A`, `#8A3B06` on light) for all small colored labels, tags, and inline accents, pairing `#9A4307` active chips with `#FFFDF8` ink in Daylight Parchment mode.
- **Do** pair `Cinzel` headings with `Archivo` prose and enable `tabular-nums` on `23438`, filter counts, numbered robot pins, and telemetry tags.
- **Do** render the official *FIRST*® Tech Challenge horizontal logo unboxed at `>=60px` digital height with generous clear space, switching automatically between `ftc-logo-reverse.png` (dark) and `ftc-logo-light.png` (light), and style *FIRST*® in italic ALL CAPS with `®` on first reference.
- **Do** keep the persistent `68px` Topbar locked to dark obsidian (`rgba(11, 9, 8, 0.94)` / `rgba(14, 11, 10, 0.96)`) across both themes so it stays true to `Topbar.png`.
- **Do** pair every robot diagram leader arrow with an obsidian backing halo (`#0B0908` at `82%` opacity) and preserve full keyboard focus and track-isolation dimming (`45%` cards, `30%` pins, `18%` arrows).
- **Do** honor `prefers-reduced-motion` by disabling smooth-scroll overrides and locking the hero scroll-split transforms to `0vw`.

### Don't:
- **Don't** add sponsorship tiers, bronze/silver/gold packages, pricing tables, or preset sponsor benefit checklists—companies must always initiate their own custom offer.
- **Don't** place a border, pill, drop shadow, background box, crop, or recolor around the official *FIRST*® Tech Challenge logo, or shrink it below `60px` height.
- **Don't** apply border-radius to buttons, cards, inputs, filter chips, or toasts; reserve full-circle (`9999px`) geometry strictly for the hero crest reticle and robot hardware target pins.
- **Don't** fabricate sponsor logos, match win-loss records, awards, testimonials, or swap real team and robot photography for generic stock imagery.
- **Don't** place decorative kickers/eyebrows above section headings, introduce neon glows or hard offset shadows, or set UI copy below readable label sizing (`11px`–`12px` floor).
- **Don't** use raw `#E03422` crimson or muted browns for small body links on dark obsidian backgrounds where contrast falls below WCAG AA (`4.5:1`).
