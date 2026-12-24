export interface NavSection {
  id: string;
  label: string;
}

export type TeamRole =
  | 'Captain'
  | 'Engineer'
  | 'Programmer'
  | 'Documenter'
  | 'Outreach';

export interface TeamMember {
  id: string;
  name: string;
  roles: TeamRole[];
  image: string;
}

export const NAV_SECTIONS: NavSection[] = [
  { id: 'hero', label: 'Intro' },
  { id: 'who-we-are', label: 'Who We Are' },
  { id: 'meet-the-team', label: 'Meet the Team' },
  { id: 'our-robot', label: 'Our Robot' },
  { id: 'sponsorships', label: 'Sponsorships' },
];

/** Exclusive Topbar entry point for the dedicated Gallery page */
export const GALLERY_NAV_ITEM: NavSection = {
  id: 'gallery',
  label: 'Gallery',
};

/**
 * Editable "Who We Are" copy.
 * Replace the placeholder copy and optional additional paragraphs below whenever ready.
 */
export const WHO_WE_ARE_CONTENT = {
  leadPrefix: 'We are team Ares in ',
  leadSuffix:
    ' First Tech Challenge, based at Tottenville High School at Staten Island, NY. We are a Student-led Rookie Team in our first year of FTC. We strive to improve STEM literacy and we reach out to companies to gain resources, find mentors, or mentor younger students to introduce them into fields such as engineering, programming and STEM as a whole.',
  editableParagraphs: [] as string[],
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'enming-zhao',
    name: 'Enming Zhao',
    roles: ['Captain'],
    image: '/images/team/enming-zhao.png',
  },
  {
    id: 'emir-seytgaziyev',
    name: 'Emir Seytgaziyev',
    roles: ['Captain'],
    image: '/images/team/emir-seytgaziyev.png',
  },
  {
    id: 'jason-dawoud',
    name: 'Jason Dawoud',
    roles: ['Engineer', 'Outreach'],
    image: '/images/team/jason-dawoud.png',
  },
  {
    id: 'abigail-samuel',
    name: 'Abigail Samuel',
    roles: ['Engineer'],
    image: '/images/team/abigail-samuel.png',
  },
  {
    id: 'ayat-meer',
    name: 'Ayat Meer',
    roles: ['Engineer'],
    image: '/images/team/ayat-meer.png',
  },
  {
    id: 'keric-wang',
    name: 'Keric Wang',
    roles: ['Engineer', 'Outreach'],
    image: '/images/team/keric-wang.png',
  },
  {
    id: 'dustin-latt',
    name: 'Dustin Latt',
    roles: ['Programmer'],
    image: '/images/team/dustin-latt.png',
  },
  {
    id: 'shanna-lin',
    name: 'Shanna Lin',
    roles: ['Engineer', 'Documenter'],
    image: '/images/team/shanna-lin.png',
  },
  {
    id: 'stephanie-lin',
    name: 'Stephanie Lin',
    roles: ['Documenter', 'Outreach'],
    image: '/images/team/stephanie-lin.png',
  },
  {
    id: 'hunter-ruan',
    name: 'Hunter Ruan',
    roles: ['Programmer'],
    image: '/images/team/hunter-ruan.png',
  },
  {
    id: 'kaicheng-weng',
    name: 'Kaicheng Weng',
    roles: ['Engineer'],
    image: '/images/team/kaicheng-weng.png',
  },
  {
    id: 'nayef-basyouni',
    name: 'Nayef Basyouni',
    roles: ['Programmer'],
    image: '/images/team/nayef-basyouni.png',
  },
  {
    id: 'hugo-chan',
    name: 'Hugo Chan',
    roles: ['Engineer'],
    image: '/images/team/hugo-chan.png',
  },
  {
    id: 'daniel-chen',
    name: 'Daniel Chen',
    roles: ['Engineer'],
    image: '/images/team/daniel-chen.png',
  },
  {
    id: 'cyrus-lam',
    name: 'Cyrus Lam',
    roles: ['Engineer', 'Documenter'],
    image: '/images/team/cyrus-lam.png',
  },
];

/**
 * Editable Sponsorship section copy & contact channels.
 * Update contactEmail when your team inbox is ready.
 */
export const SPONSORSHIP_CONTENT = {
  heading: 'Why Sponsorships Will Benefit Us As a Team',
  contactEmail: 'Aresftc23438@gmail.com',
  instagramHandle: '@23438.ares',
  instagramUrl: 'https://www.instagram.com/23438.ares/',
  intro:
    'Designing, machining, wiring, and competing with a reliable FTC robot takes far more than student hours—every mechanical revision, spare part, sensor, and tournament entry carries real cost. Direct sponsorships and donated resources let our 15 students iterate faster, test under real match conditions, and focus on engineering instead of rationing hardware.',
  impactAreas: [
    {
      title: 'Mechanical Parts & Rapid Prototyping',
      detail:
        'Fundraised support pays for structural aluminum channel, custom 3D-printing filament, surgical tubing, high-torque motors, gears, and replacement wheels so our builders can test bold mechanisms and fix broken parts quickly.',
    },
    {
      title: 'Electronics, Sensors & Match Readiness',
      detail:
        'Reliable competition performance depends on backup batteries, chargers, REV hubs, encoders, vision cameras, and clean wiring harnesses—keeping ARES 23438 consistent for our alliance partners from qualification through playoffs.',
    },
    {
      title: 'Registration, Field Elements & Workshop Resources',
      detail:
        'Contributions help cover official tournament fees, practice game elements, safety equipment, and donated workshop tooling or CNC machining access that turn student CAD models into precision hardware.',
    },
  ],
  customOfferNote:
    'We intentionally do not offer fixed sponsorship packages or preset pricing tiers. Every company supports STEM in its own way—whether through monetary funding, hardware and raw materials, machining time, or mentorship. Reach out directly with your offer via Gmail or Instagram.',
};
