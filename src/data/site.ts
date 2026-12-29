export const SITE = {
  name: 'Sney Media Limited',
  shortName: 'Sney Media',
  domain: 'https://sneymedia.com',
  email: 'sneymedialtd@gmail.com',
  gaMeasurementId: 'G-Z8Y7SYKH22',
  rcNumber: 'RC 9159158',
  rcDigits: '9159158',
  country: 'Nigeria',
  founder: 'Timothy Iloba',
  year: 2026,
  defaultTitle: 'Sney Media | Web Design & Social Media Marketing Agency',
  defaultDescription:
    'Sney Media is an international digital agency helping ambitious brands grow through website development, e-commerce solutions and social media marketing.',
  ogImage: '/images/og-share.jpg',
  ogImageAlt:
    'Sney Media — Web design, e-commerce development and social media marketing agency serving businesses worldwide',
} as const;

export const NAV_LINKS = [
  { label: 'Services', href: '/services/' },
  { label: 'Work', href: '/work/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
] as const;

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  outcomes: string[];
  idealFor: string;
  ctaLabel: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-design-development',
    slug: 'website-design-development',
    title: 'Website design & development',
    summary:
      'Clear, responsive websites and e-commerce storefronts built to turn visitors into enquiries and customers.',
    outcomes: [
      'Thoughtful structure and plain messaging that make your offer immediately clear',
      'Responsive builds tested properly across mobile, tablet, and desktop',
      'Fast, accessible pages focused on enquiries, bookings, or sales',
      'Straightforward e-commerce setup that is easy to run day to day',
    ],
    idealFor:
      'Growing businesses launching a new site, replacing an outdated store, or turning more website visits into real enquiries.',
    ctaLabel: 'Start a website project',
  },
  {
    id: 'social-media-management',
    slug: 'social-media-management',
    title: 'Social media management',
    summary:
      'Hands-on strategy, content planning, short-form editing, publishing, and plain-English reporting across TikTok and Instagram.',
    outcomes: [
      'Channel strategy shaped around your real customers and local discovery',
      'Consistent short-form video and photo editing from clips you capture on your phone',
      'Steady publishing rhythm built for long-term audience growth',
      'Clear monthly updates focused on audience response and real business impact',
    ],
    idealFor:
      'Hospitality, vegan, ethical, and independent brands that want steady social growth without hiring a full in-house team.',
    ctaLabel: 'Discuss social media',
  },
  {
    id: 'ecommerce-website-support',
    slug: 'ecommerce-website-support',
    title: 'E-commerce website support',
    summary:
      'Dependable ongoing maintenance, product and content updates, and practical improvements so your store always runs smoothly.',
    outcomes: [
      'Routine updates, fixes, and technical upkeep handled promptly',
      'New products, seasonal pages, and catalogue changes published cleanly',
      'Ongoing mobile, speed, and checkout improvements over time',
      'Direct communication with the developer who knows your storefront',
    ],
    idealFor:
      'Online shops that want a reliable technical partner keeping their store accurate, fast, and dependable.',
    ctaLabel: 'Discuss store support',
  },
];

export const PROCESS_STEPS = [
  {
    title: 'Understand your business',
    description:
      'We start by listening — learning what you sell, who you want to reach, what is slowing growth down, and what a good result looks like for you.',
  },
  {
    title: 'Build a clear plan',
    description:
      'We agree on a realistic scope, simple remote workflows, and practical priorities — whether that is structuring a storefront or setting a weekly publishing rhythm.',
  },
  {
    title: 'Deliver and refine',
    description:
      'We build, edit, publish, and keep improving based on how real customers respond. You always know what is happening in plain English.',
  },
] as const;

export interface VideoTestimonialData {
  speaker: string;
  business: string;
  location: string;
  context: string;
  videoSrc: string;
  posterSrc: string;
  posterWidth: number;
  posterHeight: number;
  captionsSrc: string;
  durationLabel: string;
  quote: string;
  transcript: string;
}

export const CHEF_MAURO_TESTIMONIAL: VideoTestimonialData = {
  speaker: 'Chef Mauro',
  business: 'Vegan Yes',
  location: 'London, UK',
  context: 'TikTok & Instagram management · July 2025 – May 2026',
  videoSrc: '/media/chef-mauro-testimonial.mp4',
  posterSrc: '/media/chef-mauro-poster.webp',
  posterWidth: 540,
  posterHeight: 960,
  captionsSrc: '/media/chef-mauro-captions.vtt',
  durationLabel: '0:25',
  quote:
    'He managed TikTok and our Instagram page for eight months and we achieved the goal we decided at the beginning.',
  transcript:
    "Hello, I'm Chef Mauro from Vegan Yes. I want to wish you Merry Christmas and say thank you to Timothy because he helped a lot with the social media. And he managed TikTok and our Instagram page for eight months and we achieved the goal we decided at the beginning. So thank you so much Timothy and Merry Christmas to you.",
};

export const JULIS_WAY_TESTIMONIAL: VideoTestimonialData = {
  speaker: "Juli's Way",
  business: 'Vegan Love Burger',
  location: 'United States',
  context: 'E-commerce website build & marketing support',
  videoSrc: '/media/julis-way-testimonial.mp4',
  posterSrc: '/media/julis-way-poster.webp',
  posterWidth: 480,
  posterHeight: 852,
  captionsSrc: '/media/julis-way-captions.vtt',
  durationLabel: '0:46',
  quote:
    "He built my website and did a fabulous job with that. He's smart, he's quite capable with marketing — he's multi-talented, so give him a whirl.",
  transcript:
    "This wonderful gentleman by the name of Timothy has been helping me to market the Vegan Love Burger. And he's probably going to help me market the Love Crackers as well. Love Crackers has been around for about three years, but the Vegan Love Burger is brand new. He built my website and did a fabulous job with that. Please check it out, it's veganloveburger.com. And check out Timothy, he's a really sweet guy, he's young, he's smart, he's quite capable with marketing and he can probably draw your logo for you. He's multi-talented so give him a whirl, he's very reasonable.",
};
