export interface GalleryPhoto {
  id: string
  src: string
  width: number
  height: number
  alt: string
  /** Desktop 4-column explicit mosaic placement (zero holes across 4x18 grid) */
  col: string
  row: string
  /** Mobile 2-column dense bento span classes */
  mobileSpan: string
  /** Per-photo focal alignment so faces & robot details stay perfectly framed */
  focalClass?: string
}

export type BayerMatrixSize = 2 | 4 | 8

export interface GalleryBayerConfig {
  /** Square halftone cell size in device pixels (1–16) */
  pixelSize?: number
  /** Ordered Bayer matrix size: 2 (checkerboard), 4 (crosshatch), 8 (smooth halftone) */
  matrix?: BayerMatrixSize
  /** Discrete quantization levels (2–16) */
  levels?: number
  /** Spatial frequency of the diagonal flow ribbons (0.3–5) */
  scale?: number
  /** Contrast shaping for calm negative space vs rich ink clusters (0.4–2.5) */
  contrast?: number
  /** Subtle animation speed (0.2–0.35 recommended) */
  speed?: number
  /** Diagonal ribbon angle in degrees (0–360) */
  flowAngle?: number
  /** Secondary fine organic turbulence weight (0–1) */
  detail?: number
  /** Drifting focal glow intensity (0–1) */
  glow?: number
  /** Background opacity: 1 = opaque bg fill, 0 = transparent halftone dots */
  bgAlpha?: number
  /** Base section background color hex */
  bg?: string
  /** Cohesive 4-stop ARES risograph ink ramp [shadow, mid-crimson, signal-orange, highlight-gold] */
  colors?: [string, string, string, string]
}

export const GALLERY_BAYER_CONFIG: Required<GalleryBayerConfig> = {
  pixelSize: 4,
  matrix: 8,
  levels: 6,
  scale: 1.5,
  contrast: 1.45,
  speed: 0.25,
  flowAngle: 30,
  detail: 0.4,
  glow: 0.5,
  bgAlpha: 1,
  bg: '#070606',
  // ARES Cyber-Obsidian risograph ink ramp: volcanic shadow -> muted crimson -> burnt orange -> warm Attic gold
  colors: ['#210907', '#58150E', '#AD3812', '#DC9422'],
}

export const GALLERY_EVENT = {
  eventName: 'FTC NYC Qualifiers',
  date: '12/19/2026',
  location: 'Leonardo Davinci Middle School',
} as const

/**
 * All 27 competition photographs from ARESWebsiteAssets/ARESGalleryImages,
 * packed by aspect ratio into a tight, zero-gap 4x18 interlocking bento collage
 * (landscape 4:3 -> 2x2 hero / 1x1 compact, portrait 3:4 & 9:16 -> 1x2 tall / 2x3 feature).
 */
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  // Band 1 — Rows 1–2
  {
    id: 'nyc-qualifiers-26',
    src: '/images/gallery/nyc-qualifiers-26.jpg',
    width: 1223,
    height: 917,
    alt: 'FTC ARES 23438 team pit table with display board and competition robot at FTC NYC Qualifiers',
    col: '1 / span 2',
    row: '1 / span 2',
    mobileSpan: 'col-span-2 row-span-2',
    focalClass: 'object-center',
  },
  {
    id: 'nyc-qualifiers-02',
    src: '/images/gallery/nyc-qualifiers-02.jpg',
    width: 688,
    height: 917,
    alt: 'Blue 23438 alliance marker held above the ARES competition robot',
    col: '3 / span 1',
    row: '1 / span 2',
    mobileSpan: 'col-span-1 row-span-2',
    focalClass: 'object-center',
  },
  {
    id: 'nyc-qualifiers-19',
    src: '/images/gallery/nyc-qualifiers-19.jpg',
    width: 1200,
    height: 1600,
    alt: 'ARES 23438 engineer making mechanical adjustments at the pit table',
    col: '4 / span 1',
    row: '1 / span 2',
    mobileSpan: 'col-span-1 row-span-2',
    focalClass: 'object-center',
  },

  // Band 2 — Rows 3–5 (staggered interlock with right portrait feature)
  {
    id: 'nyc-qualifiers-04',
    src: '/images/gallery/nyc-qualifiers-04.jpg',
    width: 688,
    height: 917,
    alt: 'Close-up of the ARES 23438 robot chassis with red alliance marker',
    col: '1 / span 1',
    row: '3 / span 2',
    mobileSpan: 'col-span-1 row-span-2',
    focalClass: 'object-center',
  },
  {
    id: 'nyc-qualifiers-07',
    src: '/images/gallery/nyc-qualifiers-07.jpg',
    width: 1223,
    height: 917,
    alt: 'ARES 23438 programmers reviewing autonomous code on a laptop in the pits',
    col: '2 / span 1',
    row: '3 / span 1',
    mobileSpan: 'col-span-1 row-span-1',
    focalClass: 'object-center',
  },
  {
    id: 'nyc-qualifiers-08',
    src: '/images/gallery/nyc-qualifiers-08.jpg',
    width: 859,
    height: 1146,
    alt: 'Team members coordinating pit strategy during FTC NYC Qualifiers',
    col: '2 / span 1',
    row: '4 / span 2',
    mobileSpan: 'col-span-1 row-span-2',
    focalClass: 'object-top',
  },
  {
    id: 'nyc-qualifiers-03',
    src: '/images/gallery/nyc-qualifiers-03.jpg',
    width: 1223,
    height: 917,
    alt: 'ARES 23438 builder fine-tuning electronics and wiring before a match',
    col: '1 / span 1',
    row: '5 / span 1',
    mobileSpan: 'col-span-1 row-span-1',
    focalClass: 'object-center',
  },
  {
    id: 'nyc-qualifiers-23',
    src: '/images/gallery/nyc-qualifiers-23.jpg',
    width: 1200,
    height: 1600,
    alt: 'ARES 23438 drive team preparing the robot on the competition field',
    col: '3 / span 2',
    row: '3 / span 3',
    mobileSpan: 'col-span-2 row-span-2',
    focalClass: 'object-center',
  },

  // Band 3 — Rows 6–7
  {
    id: 'nyc-qualifiers-13',
    src: '/images/gallery/nyc-qualifiers-13.jpg',
    width: 1600,
    height: 1200,
    alt: 'Large robotics team group photo inside the Leonardo Davinci Middle School gym',
    col: '1 / span 2',
    row: '6 / span 2',
    mobileSpan: 'col-span-2 row-span-2',
    focalClass: 'object-center',
  },
  {
    id: 'nyc-qualifiers-05',
    src: '/images/gallery/nyc-qualifiers-05.jpg',
    width: 688,
    height: 917,
    alt: 'ARES 23438 robot and driver gamepad staged on the pit table',
    col: '3 / span 1',
    row: '6 / span 2',
    mobileSpan: 'col-span-1 row-span-2',
    focalClass: 'object-center',
  },
  {
    id: 'nyc-qualifiers-09',
    src: '/images/gallery/nyc-qualifiers-09.jpg',
    width: 859,
    height: 1146,
    alt: 'ARES 23438 pit crew checking match schedule and telemetry between rounds',
    col: '4 / span 1',
    row: '6 / span 2',
    mobileSpan: 'col-span-1 row-span-2',
    focalClass: 'object-top',
  },

  // Band 4 — Rows 8–9 (centered sizing cube showcase flanked by tall portraits)
  {
    id: 'nyc-qualifiers-20',
    src: '/images/gallery/nyc-qualifiers-20.jpg',
    width: 1200,
    height: 1600,
    alt: 'Overhead detail of the REV Control Hub and wiring harness on robot 23438',
    col: '1 / span 1',
    row: '8 / span 2',
    mobileSpan: 'col-span-1 row-span-2',
    focalClass: 'object-center',
  },
  {
    id: 'nyc-qualifiers-01',
    src: '/images/gallery/nyc-qualifiers-01.jpg',
    width: 688,
    height: 917,
    alt: 'FTC ARES 23438 robot inside the official sizing cube during inspection',
    col: '2 / span 2',
    row: '8 / span 2',
    mobileSpan: 'col-span-2 row-span-2',
    focalClass: 'object-[50%_42%]',
  },
  {
    id: 'nyc-qualifiers-17',
    src: '/images/gallery/nyc-qualifiers-17.jpg',
    width: 1032,
    height: 1376,
    alt: 'Two ARES 23438 teammates talking strategy beside the pits',
    col: '4 / span 1',
    row: '8 / span 2',
    mobileSpan: 'col-span-1 row-span-2',
    focalClass: 'object-top',
  },

  // Band 5 — Rows 10–12 (staggered interlock with left ARES display board feature)
  {
    id: 'nyc-qualifiers-12',
    src: '/images/gallery/nyc-qualifiers-12.jpg',
    width: 860,
    height: 1146,
    alt: 'ARES 23438 tri-fold pit display board featuring team roster and Spartan artwork',
    col: '1 / span 2',
    row: '10 / span 3',
    mobileSpan: 'col-span-2 row-span-2',
    focalClass: 'object-center',
  },
  {
    id: 'nyc-qualifiers-21',
    src: '/images/gallery/nyc-qualifiers-21.jpg',
    width: 1600,
    height: 1200,
    alt: 'Close-up of wiring inspection on the ARES 23438 REV hub assembly',
    col: '3 / span 1',
    row: '10 / span 1',
    mobileSpan: 'col-span-1 row-span-1',
    focalClass: 'object-center',
  },
  {
    id: 'nyc-qualifiers-24',
    src: '/images/gallery/nyc-qualifiers-24.jpg',
    width: 1200,
    height: 1600,
    alt: 'Teams lining up their robots along the field perimeter for qualification play',
    col: '4 / span 1',
    row: '10 / span 2',
    mobileSpan: 'col-span-1 row-span-2',
    focalClass: 'object-center',
  },
  {
    id: 'nyc-qualifiers-06',
    src: '/images/gallery/nyc-qualifiers-06.jpg',
    width: 688,
    height: 917,
    alt: 'Full side view of the ARES 23438 competition robot at the inspection table',
    col: '3 / span 1',
    row: '11 / span 2',
    mobileSpan: 'col-span-1 row-span-2',
    focalClass: 'object-center',
  },
  {
    id: 'nyc-qualifiers-11',
    src: '/images/gallery/nyc-qualifiers-11.jpg',
    width: 1528,
    height: 1146,
    alt: 'Candid pit selfie with safety glasses during the qualifier',
    col: '4 / span 1',
    row: '12 / span 1',
    mobileSpan: 'col-span-1 row-span-1',
    focalClass: 'object-center',
  },

  // Band 6 — Rows 13–14 (right landscape hero)
  {
    id: 'nyc-qualifiers-18',
    src: '/images/gallery/nyc-qualifiers-18.jpg',
    width: 774,
    height: 1376,
    alt: 'Candid backstage moment with ARES 23438 teammates',
    col: '1 / span 1',
    row: '13 / span 2',
    mobileSpan: 'col-span-1 row-span-2',
    focalClass: 'object-top',
  },
  {
    id: 'nyc-qualifiers-10',
    src: '/images/gallery/nyc-qualifiers-10.jpg',
    width: 1032,
    height: 1376,
    alt: 'Teammate resting in the pit area after a long day of qualification matches',
    col: '2 / span 1',
    row: '13 / span 2',
    mobileSpan: 'col-span-1 row-span-2',
    focalClass: 'object-center',
  },
  {
    id: 'nyc-qualifiers-16',
    src: '/images/gallery/nyc-qualifiers-16.jpg',
    width: 1600,
    height: 1200,
    alt: 'Teams and spectators gathered in the gymnasium at Leonardo Davinci Middle School',
    col: '3 / span 2',
    row: '13 / span 2',
    mobileSpan: 'col-span-2 row-span-2',
    focalClass: 'object-center',
  },

  // Band 7 — Rows 15–16 (twin feature heroes)
  {
    id: 'nyc-qualifiers-14',
    src: '/images/gallery/nyc-qualifiers-14.jpg',
    width: 1600,
    height: 1200,
    alt: 'Competition teams posing together in the tournament gym',
    col: '1 / span 2',
    row: '15 / span 2',
    mobileSpan: 'col-span-2 row-span-2',
    focalClass: 'object-center',
  },
  {
    id: 'nyc-qualifiers-22',
    src: '/images/gallery/nyc-qualifiers-22.jpg',
    width: 1200,
    height: 1600,
    alt: 'ARES 23438 teammate wearing a dinosaur mascot head in front of the pit display',
    col: '3 / span 2',
    row: '15 / span 2',
    mobileSpan: 'col-span-2 row-span-2',
    focalClass: 'object-[50%_38%]',
  },

  // Band 8 — Rows 17–18 (centered group celebration finale)
  {
    id: 'nyc-qualifiers-25',
    src: '/images/gallery/nyc-qualifiers-25.jpg',
    width: 688,
    height: 917,
    alt: 'Yellow mascot costume in the hallway at FTC NYC Qualifiers',
    col: '1 / span 1',
    row: '17 / span 2',
    mobileSpan: 'col-span-1 row-span-2',
    focalClass: 'object-top',
  },
  {
    id: 'nyc-qualifiers-15',
    src: '/images/gallery/nyc-qualifiers-15.jpg',
    width: 1600,
    height: 1200,
    alt: 'All-team group celebration at the FTC NYC Qualifiers',
    col: '2 / span 2',
    row: '17 / span 2',
    mobileSpan: 'col-span-2 row-span-2',
    focalClass: 'object-center',
  },
  {
    id: 'nyc-qualifiers-27',
    src: '/images/gallery/nyc-qualifiers-27.jpg',
    width: 860,
    height: 1146,
    alt: 'Inflatable green alien mascot mingling with teams in the competition pit area',
    col: '4 / span 1',
    row: '17 / span 2',
    mobileSpan: 'col-span-1 row-span-2',
    focalClass: 'object-top',
  },
]
