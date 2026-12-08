export interface RegistrationOption {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  ctaLabel: string;
  href: string;
  iconName: 'ai' | 'stall' | 'gaming';
  accentClass: string;
}

export interface EventTrack {
  id: string;
  title: string;
  summary: string;
  iconName:
    | 'ai'
    | 'technical'
    | 'cybersecurity'
    | 'gaming'
    | 'entrepreneurship'
    | 'media'
    | 'exhibition'
    | 'innovation';
}

export interface SocialPlatform {
  id: 'instagram' | 'tiktok' | 'linkedin' | 'whatsapp' | 'whatsapp-channel';
  name: string;
  handle: string;
  actionText: string;
  href: string;
  accentColor: string;
}

export const BRAND_ASSETS = {
  ccsLogo: '/assets/aistudio/CCS_LOGO__1__9fb752ca.png',
  nexoraLogo: '/assets/aistudio/IMG_20261021_235518_06144a23.png',
  heroBackdrop: '/src/assets/images/nexora_light_hero_backdrop_1796759335476.jpg',
  innovationMesh: '/src/assets/images/nexora_light_innovation_prism_1796759336080.jpg',
} as const;

export const REGISTRATION_OPTIONS: RegistrationOption[] = [
  {
    id: 'ai-technical',
    index: '01',
    title: 'AI & Technical Competitions',
    category: 'Competitions',
    description:
      'Showcase your technical skills, creativity, problem-solving abilities, and AI expertise through exciting competitions.',
    ctaLabel: 'Register Now',
    href: 'https://forms.gle/ZtGm8HXaBPHC86GQA',
    iconName: 'ai',
    accentClass: 'from-[#00B4FF]/14 via-[#0E49B5]/6 to-transparent',
  },
  {
    id: 'stall-registration',
    index: '02',
    title: 'Stall Registration & Application',
    category: 'Startups & Exhibition',
    description:
      'Have a business, startup, innovative product, or creative idea? Apply for a stall and showcase your work at CCS NEXORA 2026.',
    ctaLabel: 'Apply for a Stall',
    href: 'https://forms.gle/FpLpbTXvQX1RMcBSA',
    iconName: 'stall',
    accentClass: 'from-[#0E49B5]/12 via-[#00B4FF]/8 to-transparent',
  },
  {
    id: 'gaming-competitions',
    index: '03',
    title: 'Gaming Competitions',
    category: 'Esports Arena',
    description:
      'Compete, challenge your opponents, and demonstrate your gaming skills in exciting gaming competitions.',
    ctaLabel: 'Register for Gaming',
    href: 'https://forms.gle/95y3D82FpYMRpgqU7',
    iconName: 'gaming',
    accentClass: 'from-[#00B4FF]/14 via-[#1F5648]/8 to-transparent',
  },
];

export const EVENT_TRACKS: EventTrack[] = [
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    summary: 'Applied machine learning, prompt engineering, and intelligent problem-solving.',
    iconName: 'ai',
  },
  {
    id: 'technical-competitions',
    title: 'Technical Competitions',
    summary: 'Algorithmic challenges, rapid prototyping, and software engineering duels.',
    iconName: 'technical',
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    summary: 'Capture-the-flag defense, vulnerability analysis, and resilient systems.',
    iconName: 'cybersecurity',
  },
  {
    id: 'gaming-esports',
    title: 'Gaming & Esports',
    summary: 'High-stakes campus tournaments built for competitive squads and solo contenders.',
    iconName: 'gaming',
  },
  {
    id: 'entrepreneurship-stalls',
    title: 'Entrepreneurship & Stalls',
    summary: 'Student-led ventures, product demos, and live startup showcases.',
    iconName: 'entrepreneurship',
  },
  {
    id: 'creative-media',
    title: 'Creative Media',
    summary: 'Digital storytelling, UI/UX craft, and visual design innovation.',
    iconName: 'media',
  },
  {
    id: 'art-project-exhibition',
    title: 'Art & Project Exhibition',
    summary: 'Interactive student builds, hardware prototypes, and creative installations.',
    iconName: 'exhibition',
  },
  {
    id: 'digital-innovation',
    title: 'Digital Innovation',
    summary: 'Cross-disciplinary ideas shaping tomorrow’s computing ecosystem.',
    iconName: 'innovation',
  },
];

export const SOCIAL_PLATFORMS: SocialPlatform[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@ccs.uop',
    actionText: 'Follow Updates',
    href: 'https://www.instagram.com/ccs.uop?avpt=bGY3MTlodHl2a3Nh',
    accentColor: '#E1306C',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@ccs.uop',
    actionText: 'Watch Highlights',
    href: 'https://www.tiktok.com/@ccs.uop?_r=1&_t=ZS-9C40saBT5sa',
    accentColor: '#0B2A5C',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'Core Computing Society',
    actionText: 'Connect With CCS',
    href: 'https://www.linkedin.com/company/core-computing-society/',
    accentColor: '#0A66C2',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    handle: '03139373891',
    actionText: 'Message Team',
    href: 'https://wa.me/923139373891',
    accentColor: '#16A34A',
  },
  {
    id: 'whatsapp-channel',
    name: 'WhatsApp Channel',
    handle: 'Official Broadcasts',
    actionText: 'Join Channel',
    href: 'https://whatsapp.com/channel/0029VbC9w0VIN9iweWP8j10s',
    accentColor: '#0088D8',
  },
];
