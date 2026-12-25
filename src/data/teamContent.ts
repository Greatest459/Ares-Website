export interface NavSection {
  id: string;
  label: string;
}

export type TeamRole =
  | 'Captain'
  | 'Creator of this Website'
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
    roles: ['Captain', 'Creator of this Website'],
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

export type SponsorBenefitIcon =
  | 'receipt'
  | 'social'
  | 'banner'
  | 'apparel'
  | 'website'
  | 'robot';

export interface SponsorBenefit {
  id: string;
  icon: SponsorBenefitIcon;
  title: string;
  description: string;
}

export type SponsorshipTierId = 'bronze' | 'silver' | 'gold' | 'diamond';

export interface SponsorshipTier {
  id: SponsorshipTierId;
  name: string;
  priceRange: string;
  tagline: string;
  accentColor: string;
  featured?: boolean;
  apparelSpace: string;
  socialMediaPost: string;
  bannerSpace: string;
  websiteSpace: string;
  robotSticker: boolean;
}

export const SPONSOR_BENEFITS: SponsorBenefit[] = [
  {
    id: 'tax-receipt',
    icon: 'receipt',
    title: 'Tax Receipt Provided',
    description: 'Official donation receipt provided upon request by email.',
  },
  {
    id: 'social-media',
    icon: 'social',
    title: 'Social Media Promotion',
    description: 'Promotional sponsor features shared on @23438.ares.',
  },
  {
    id: 'banner',
    icon: 'banner',
    title: 'Team Banner Placement',
    description: 'Your logo displayed on our pit banner at competitions.',
  },
  {
    id: 'apparel',
    icon: 'apparel',
    title: 'Team Apparel Recognition',
    description: 'Your logo printed on the back of official team shirts.',
  },
  {
    id: 'website',
    icon: 'website',
    title: 'Website Visibility',
    description: 'Your brand featured directly on the ARES 23438 site.',
  },
  {
    id: 'robot',
    icon: 'robot',
    title: 'Robot Branding',
    description: 'Custom sponsor sticker mounted right on our competition robot.',
  },
];

export const SPONSORSHIP_TIERS: SponsorshipTier[] = [
  {
    id: 'bronze',
    name: 'Bronze',
    priceRange: '$50 – $149',
    tagline: 'Community & local supporter',
    accentColor: '#E09664',
    apparelSpace: '2" × 2"',
    socialMediaPost: 'Logo in sponsors post',
    bannerSpace: '4" × 4"',
    websiteSpace: 'Small logo',
    robotSticker: false,
  },
  {
    id: 'silver',
    name: 'Silver',
    priceRange: '$150 – $349',
    tagline: 'Growing robotics partner',
    accentColor: '#DDD7CE',
    apparelSpace: '3" × 3"',
    socialMediaPost: 'Dedicated slide in sponsors post',
    bannerSpace: '6" × 6"',
    websiteSpace: 'Medium logo',
    robotSticker: true,
  },
  {
    id: 'gold',
    name: 'Gold',
    priceRange: '$350 – $699',
    tagline: 'Featured season sponsor',
    accentColor: '#FFD84D',
    featured: true,
    apparelSpace: '4" × 4"',
    socialMediaPost: 'Dedicated post',
    bannerSpace: '8" × 8"',
    websiteSpace: 'Large logo',
    robotSticker: true,
  },
  {
    id: 'diamond',
    name: 'Diamond',
    priceRange: '$700+',
    tagline: 'Flagship engineering partner',
    accentColor: '#FAF3E8',
    apparelSpace: '5" × 5"',
    socialMediaPost: 'Dedicated post + video',
    bannerSpace: '10" × 10"',
    websiteSpace: 'Logo + company description',
    robotSticker: true,
  },
];

export interface DotGridWaveConfig {
  colors: [string, string];
  bg: string;
  bgAlpha: number;
  spacing: number;
  dotSize: number;
  waveScale: number;
  waveSpeed: number;
  angle: number;
  falloff: number;
  mouse: number;
}

export const SPONSORSHIP_DOT_WAVE_CONFIG: DotGridWaveConfig = {
  colors: ['#FF8700', '#EE0E0E'],
  bg: '#000000',
  bgAlpha: 1,
  spacing: 0.52,
  dotSize: 0.64,
  waveScale: 1.41,
  waveSpeed: 0.69,
  angle: 315,
  falloff: 0.52,
  mouse: 0.21,
};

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
  benefitsHeading: 'Sponsor Benefits',
  benefitsIntro:
    'Supporting ARES 23438 puts your organization in front of students, families, engineers, and the NYC robotics community across every competition and outreach event.',
  taxReceiptFootnote:
    "*Need a tax receipt? Just let us know in your email and we'll provide one for your donation.",
  tableHeading: 'Sponsorship Packages',
  tableSubheading:
    'Suggested contribution tiers scaled for a rookie FTC team—or build a completely custom arrangement below.',
  customOfferHeading: 'Support Our Team!',
  customOfferNote:
    'Every contribution helps us buy parts, attend competitions, and give more students hands-on experience in STEM. Thank you for supporting ARES!',
};
