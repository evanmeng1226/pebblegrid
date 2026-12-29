export interface ProjectItem {
  id: 'mh-window' | 'yuanclub' | 'kauri-roast' | 'northshore' | 'harbourside' | 'signal-ledger';
  title: string;
  subtitle: string;
  category: string;
  badge: string;
  bg: string;
  highlight: string;
  brief: string;
  deliverables: string[];
}

export interface GridBlockLayout {
  x: number;
  y: number;
  w: number;
  h: number;
  rx: number;
  fill: string;
}

export type GridLayout = Record<'b1' | 'b2' | 'b3' | 'b4' | 'b5' | 'b6', GridBlockLayout>;

export const PROJECTS: Record<ProjectItem['id'], ProjectItem> = {
  'mh-window': {
    id: 'mh-window',
    title: 'M&H Window Concepts',
    subtitle: 'Custom Drapes & Roller Blinds · Auckland',
    category: 'Interiors / Web',
    badge: 'Interiors',
    bg: '#1E3A34',
    highlight: 'Architectural lookbook with a frictionless 3-step measure & quote flow.',
    brief:
      'We redesigned M&H Window Concepts into a calm, gallery-led digital showroom. Homeowners can explore fabric textures, compare light-filtering options, and book an in-home measure in under 45 seconds.',
    deliverables: [
      'Editorial product showcase with responsive grid architecture',
      'Interactive measure & quote inquiry flow with instant validation',
      'Sub-second page transitions and mobile-first navigation',
      'Custom SVG iconography & warm neutral typography system',
    ],
  },
  yuanclub: {
    id: 'yuanclub',
    title: 'YuanClub',
    subtitle: 'Auckland Social Club · Events & Community',
    category: 'Community / Platform',
    badge: 'Community',
    bg: '#111110',
    highlight: 'High-taste editorial event calendar engineered for effortless member RSVPs.',
    brief:
      'YuanClub needed a digital home that felt like an invite-only magazine rather than a generic ticketing page. We built a moody, high-contrast layout spotlighting upcoming gatherings and streamlined seat reservations.',
    deliverables: [
      'Chronological editorial event feed with live availability tags',
      'One-tap RSVP interaction designed for mobile sharing',
      'Bespoke dark-emerald palette paired with Fraunces display type',
      'Zero-bloat frontend architecture for instant loading',
    ],
  },
  'kauri-roast': {
    id: 'kauri-roast',
    title: 'Kauri Roast',
    subtitle: 'Artisan Coffee Roastery · Direct-to-Consumer',
    category: 'E-Commerce',
    badge: 'E-Commerce',
    bg: '#C85A32',
    highlight: 'Tactile storefront built to turn first-time tasters into recurring subscribers.',
    brief:
      'For Kauri Roast, we replaced cluttered retail templates with a warm, tactile product grid. Each single-origin roast is presented with tasting notes, grind selectors, and a straightforward subscription cadence toggle.',
    deliverables: [
      'High-conversion subscription & bundle builder UX',
      'Warm paper-inspired palette echoing craft packaging',
      'Clean typographic hierarchy emphasizing origin stories',
      'Fully responsive touch-friendly cart drawer experience',
    ],
  },
  northshore: {
    id: 'northshore',
    title: 'Northshore Studio',
    subtitle: 'Architectural Practice · Residential & Coastal',
    category: 'Architecture',
    badge: 'Architecture',
    bg: '#1A1A19',
    highlight: 'Monochrome index portfolio where structure and negative space lead.',
    brief:
      'Northshore Studio asked for a quiet, restrained website that lets residential concrete and timber projects breathe. We delivered a sharp monochrome layout inspired by architectural monographs.',
    deliverables: [
      'Asymmetric index-style project archive',
      'Hairline grid dividers and generous editorial margins',
      'Keyboard & touch-accessible project detail drawer',
      'High-contrast dark showcase mode for photography',
    ],
  },
  harbourside: {
    id: 'harbourside',
    title: 'Harbourside Dental',
    subtitle: 'Boutique Clinic · Devonport',
    category: 'Healthcare',
    badge: 'Healthcare',
    bg: '#1E3A34',
    highlight: 'Calm, trust-first patient experience with clear appointment slots.',
    brief:
      'Dental websites often feel cold or overwhelming. We shaped Harbourside Dental around clarity, soft mineral greens, and direct scheduling cues so new patients feel comfortable before they even arrive.',
    deliverables: [
      'Accessible, high-legibility typography and calm color tokens',
      'Immediate appointment slot preview module',
      'Clear treatment index without medical jargon walls',
      'Optimized mobile layout for quick phone calls & directions',
    ],
  },
  'signal-ledger': {
    id: 'signal-ledger',
    title: 'Signal Ledger',
    subtitle: 'FinTech Analytics Tool · B2B SaaS',
    category: 'FinTech',
    badge: 'FinTech',
    bg: '#111110',
    highlight: 'Crisp, data-forward marketing site built for technical buyers.',
    brief:
      'Signal Ledger needed to stand apart from generic purple SaaS landing pages. We paired obsidian surfaces with razor-sharp metrics, minimal SVG data visualizations, and direct product storytelling.',
    deliverables: [
      'Custom inline SVG sparklines and live KPI preview cards',
      'Sharp Space Grotesk UI typography with tabular figures',
      'Clear conversion paths for demos and API docs',
      'Ultra-lightweight single-bundle performance',
    ],
  },
};

export const PROJECT_LIST: ProjectItem[] = Object.values(PROJECTS);

export const GRID_LAYOUTS: GridLayout[] = [
  {
    b1: { x: 8, y: 8, w: 136, h: 68, rx: 34, fill: '#111110' },
    b2: { x: 156, y: 8, w: 76, h: 68, rx: 34, fill: '#C85A32' },
    b3: { x: 8, y: 86, w: 68, h: 68, rx: 22, fill: '#1E3A34' },
    b4: { x: 86, y: 86, w: 146, h: 68, rx: 34, fill: '#E6E0D6' },
    b5: { x: 8, y: 164, w: 104, h: 68, rx: 24, fill: '#c5c3c1' },
    b6: { x: 122, y: 164, w: 110, h: 68, rx: 34, fill: '#1E3A34' },
  },
  {
    b1: { x: 8, y: 8, w: 72, h: 146, rx: 36, fill: '#1E3A34' },
    b2: { x: 92, y: 86, w: 64, h: 68, rx: 20, fill: '#C85A32' },
    b3: { x: 168, y: 8, w: 64, h: 146, rx: 32, fill: '#111110' },
    b4: { x: 92, y: 8, w: 64, h: 66, rx: 33, fill: '#c5c3c1' },
    b5: { x: 8, y: 166, w: 148, h: 66, rx: 33, fill: '#E6E0D6' },
    b6: { x: 168, y: 166, w: 64, h: 66, rx: 22, fill: '#1E3A34' },
  },
  {
    b1: { x: 96, y: 164, w: 136, h: 68, rx: 34, fill: '#E6E0D6' },
    b2: { x: 8, y: 8, w: 68, h: 68, rx: 22, fill: '#111110' },
    b3: { x: 88, y: 8, w: 144, h: 68, rx: 34, fill: '#1E3A34' },
    b4: { x: 8, y: 86, w: 144, h: 68, rx: 24, fill: '#C85A32' },
    b5: { x: 164, y: 86, w: 68, h: 68, rx: 34, fill: '#c5c3c1' },
    b6: { x: 8, y: 164, w: 76, h: 68, rx: 34, fill: '#111110' },
  },
];
