---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: []
---

# Surface Brief: FTC ARES 23438 Team Showcase

- **Scope:** Single-page robotics team showcase (`src/App.tsx` and section modules).
- **Mode:** Persuade
- **Audience:** Potential corporate and community sponsors first; *FIRST*® Tech Challenge alliance partners and scouts second.
- **Job:** Convince sponsors to reach out directly with a custom offer (no fixed packages) while letting scouts inspect ARES 23438's 15-student roster and real robot subsystems.
- **Proof:** Real 15-member group photo, 15 sharp individual student portraits, actual competition robot photo (`Image of our Robot.png`), official ARES Spartan-duck crest, and brand-compliant *FIRST*® Tech Challenge logo.
- **Constraints:** Greek-style display font (`Cinzel`), red/yellow/orange palette, Topbar inspired by `Topbar.png`, hero scroll-split of `FTC ARES 23438`, generous editable space in "Who We Are" beginning with `"We are team Ares in FIRST First Tech Challenge, and bla bla bla"`, arrow-annotated robot breakdown, zero sponsorship packages/tiers, and official *FIRST*® logo rules.
- **Open decisions:** Final team story paragraphs, verified robot subsystem specs, and live team contact email (all isolated in `src/data/` for fast student editing).

## Direction contract

- **THESIS:** Frame FTC ARES 23438 as a live Hellenic engineering telemetry arena rather than a generic school-club template or sponsor tier-table site, pairing scroll-linked kinetic typography with an interactive path-isolating robot schematic.
- **OWN-WORLD:** Matte warm-obsidian vacuum ground (`#0B0908`) with warm carbon telemetry panels (`#14100E`), concentric red (`#E02F1E`), signal orange (`#F26419`), and Attic gold (`#F5C518`) hairline detector rings, chiseled Greek display capitals (`Cinzel`), crisp technical grotesk (`Archivo`) with tabular numerals, and a Topbar-toggled warm parchment daylight mode (`#FAF5EC`) that keeps *FIRST*® logo polarity compliant.
- **STORY:** Visitors see FTC ARES 23438 and its emblems split cleanly off-screen on scroll, meet the 15 students in the group photo and filterable individual roster, isolate real mechanical paths (Intake → Transfer → Shooter + Hubs, Mecanum, Servos) on the actual robot photo, and reach out with a custom sponsorship offer.
- **FIRST VIEWPORT:** Persistent 68px obsidian Topbar (`Topbar.png` anatomy: ARES crest + `ARES` left, 5 working section buttons center, theme toggle + cream CTA right) above a full-viewport concentric-ring hero centering the ARES crest reticle, unified `FTC ARES 23438` display title (`clamp(2.75rem, 6.2vw, 5.75rem)`), primary `Reach Out to Sponsor` and secondary `Inspect Our Robot` actions, and the bottom telemetry rail holding the unboxed ≥60px *FIRST*® Tech Challenge reverse logo.
- **FORM:** Telemetry Arena (competitive catalog challenger `scientific-notation-particle-detector-event-display` translated into ARES's pinned Greek red/orange/gold world; chosen on decision board), seed:9bd5f526b071bb1b.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
