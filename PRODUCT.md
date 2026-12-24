# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Potential corporate, local business, and community sponsors evaluating whether to support a student robotics team with funding, parts, machining, or resources, and looking for how to initiate a custom offer.
- **Secondary:** *FIRST*® Tech Challenge alliance partners and scouts evaluating ARES 23438's robot architecture, subsystems, and student engineering roster ahead of matches and alliance selection.

## Product Purpose

Introduce FTC ARES 23438 as a capable, student-led *FIRST*® Tech Challenge robotics team, showcase the 15-member roster and the engineering behind their competition robot, and persuade potential sponsors to reach out directly with custom support offers. Success means a prospective sponsor understands who ARES is, sees real engineering effort on the robot and team, understands why resources and funding matter, and immediately knows how to contact the team without predetermined sponsorship tiers.

## Positioning

A hands-on, 15-student *FIRST*® Tech Challenge team combining mechanical engineering, programming, documentation, and outreach under the ARES 23438 identity—inviting bespoke partnerships where sponsors define how they want to support the team rather than picking from rigid bronze/silver/gold packages.

## Operating Context

Viewed on desktop and mobile browsers by prospective sponsors reviewing a team outreach link, and by FTC alliance partners/scouts at competitions or during pre-event scouting. Sections must be directly reachable from a persistent top navigation bar, and editable placeholder zones ("Who We Are" copy and robot subsystem callout details) must stay clean and straightforward for team members to update in code later.

## Capabilities and Constraints

- Single-page showcase website with a persistent Topbar featuring the ARES logo and "Ares" label on the left, working buttons that scroll/jump smoothly to every section, and an outreach action.
- Required sections in order:
  1. **Hero:** Displays formatted team identity `FTC ARES 23438`, ARES team logo, and official *FIRST*® Tech Challenge logo. Scrolling down splits the team name and number so they travel cleanly outside the left and right edges of the viewport.
  2. **Who We Are:** Features the team group photo (`Group Picture.png`) alongside a generously spaced narrative area beginning with `"We are team Ares in FIRST First Tech Challenge, and bla bla bla"` left open for the team to replace later.
  3. **Meet the Team:** Showcases all 15 individual team members using their portraits, names, and roles.
  4. **Our Robot:** Displays the team's actual robot photo (`Image of our Robot.png`) with clear arrows pointing to subsystems (e.g., intake, transfer, shooter, drivetrain, electronics/launcher) and best-guess technical explanations formatted for easy future editing.
  5. **Why Sponsorships Will Benefit Us As a Team:** Explains how financial support and donated resources elevate the team's robot build, competition access, and STEM learning. **Strict constraint:** Zero sponsorship package deals or tiered pricing tables—companies must reach out directly to ARES with their own offer.
- **Undecided / editable facts:** Final "Who We Are" team story text, verified robot subsystem specs, and final live team contact email/social links (no real email address was supplied yet; use a clearly marked editable contact address/action and never fabricate sponsors, awards, match records, or testimonials).

## Brand Commitments

- **Team Identity:** `FTC ARES 23438` (Topbar wordmark: `Ares` with ARES helmet-duck crest logo on the left).
- **Binding visual constraints from user brief:** Greek-style display typography; palette led by red, yellow, and orange; Topbar layout inspired by `Topbar.png`.
- **Official *FIRST*® Brand Compliance (`FIRST Logo Images/RULES/`):**
  - Use full-color reverse *FIRST*® Tech Challenge horizontal logo on dark backgrounds (or full-color standard on light backgrounds); never place on busy backgrounds, never distort, rotate, recolor, crop, or wrap in a containing box/border.
  - Respect minimum height (≥60px digital height for FTC Horizontal with icon) and minimum clear space equal to the height/width of the "F" in *FIRST*.
  - Format *FIRST*® in ALL CAPS and italics in text, with `®` on first reference; never pluralize or make possessive.

## Evidence on Hand

- `ARESWebsiteAssets/Ares Logo.png` — Official ARES 23438 Spartan-duck helmet emblem (800×1000).
- `ARESWebsiteAssets/Group Picture.png` — Full 15-member team group photograph (1526×1019).
- `ARESWebsiteAssets/Image of our Robot.png` — Actual ARES 23438 competition robot photograph.
- `ARESWebsiteAssets/Individual Team Member images separated/*.png` — 15 high-resolution individual member cards with crisp portraits, names, and roles.
- `ARESWebsiteAssets/FIRST Logo Images/` — Official *FIRST*® and *FIRST*® Tech Challenge horizontal/vertical RGB and reverse PNG logos plus official usage rules screenshots.
- `ARESWebsiteAssets/Topbar.png` — Reference navigation bar layout.
- **Absences not to fabricate:** No existing sponsor logos, no match win-loss records or award titles, no verified sponsor tier benefits, and no fabricated quotes or testimonials.

## Product Principles

1. **Real team, real hardware:** Every visual slot showcases ARES's actual robot, actual 15 students, and official emblems—never stock filler or fabricated accolades.
2. **Bespoke sponsorship over transactions:** Frame sponsorships as an open partnership conversation with zero package deals or tier grids.
3. **Scannable for scouts, persuasive for sponsors:** Balance sponsor storytelling with concrete mechanical callouts so FTC alliance partners can immediately inspect how the robot intakes, transfers, and launches game elements.
4. **Built for student handoff:** Keep editable text ("Who We Are" story, robot callout coordinates/descriptions, team roster, contact info) cleanly centralized in typed data modules so team members can edit copy in minutes.

## Accessibility & Inclusion

- High text contrast (≥4.5:1 body, ≥3:1 display), full keyboard navigation across Topbar links and interactive robot callouts, and `prefers-reduced-motion` support so the hero scroll-split and transitions degrade gracefully.
