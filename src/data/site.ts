export const SITE = {
  name: 'Sney Media Ltd',
  shortName: 'Sney Media',
  domain: 'https://sneymedia.com',
  email: 'sneymedialtd@gmail.com',
  rcNumber: 'RC 9159158',
  country: 'Nigeria',
  founder: 'Timothy Iloba',
  year: 2026,
  defaultTitle: 'Sney Media Ltd — Websites, Social Media & E-commerce Support',
  defaultDescription:
    'Sney Media Ltd is a Nigerian-registered digital agency serving international businesses with websites, social media management, and e-commerce support.',
  ogImage: '/images/og-share.png',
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
  number: string;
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
    number: '01',
    title: 'Website design & development',
    summary:
      'Responsive marketing websites and e-commerce storefronts built for clarity, fast loading, and real business enquiries.',
    outcomes: [
      'Clear structure and messaging that explain what you offer without friction',
      'Responsive layouts tested across mobile, tablet, and desktop screens',
      'Accessible, fast-loading builds designed to convert visitors into leads or customers',
      'Clean e-commerce storefront setup with straightforward product management',
    ],
    idealFor:
      'Growing businesses launching a new site, replacing an outdated storefront, or improving how visitors turn into enquiries.',
    ctaLabel: 'Discuss a website project',
  },
  {
    id: 'social-media-management',
    slug: 'social-media-management',
    number: '02',
    title: 'Social media management',
    summary:
      'Practical strategy, content planning, short-form editing, consistent publishing, and plain-English reporting across TikTok and Instagram.',
    outcomes: [
      'Channel strategy shaped around your real audience and business goals',
      'Monthly content planning and short-form video/photo editing from your raw clips',
      'Consistent publishing cadence tailored to platform habits and local discovery',
      'Honest monthly reporting focused on audience growth and real customer response',
    ],
    idealFor:
      'Hospitality, vegan, ethical, and independent consumer brands that want consistent social growth without hiring an in-house team.',
    ctaLabel: 'Discuss social media management',
  },
  {
    id: 'ecommerce-website-support',
    slug: 'ecommerce-website-support',
    number: '03',
    title: 'E-commerce website support',
    summary:
      'Reliable ongoing maintenance, product and content updates, and practical storefront improvements so your shop stays accurate and dependable.',
    outcomes: [
      'Routine updates, bug fixes, and storefront maintenance handled promptly',
      'Product additions, seasonal collections, and landing-page content updates',
      'Usability, mobile checkout, and page-speed improvements over time',
      'Direct communication with the developer who knows your storefront',
    ],
    idealFor:
      'Online retailers who need a dependable technical partner to maintain and improve their store week to week.',
    ctaLabel: 'Discuss e-commerce support',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Understand the business',
    description:
      'We start by learning how your business works, who you want to reach, what is currently getting in the way, and what a meaningful result looks like for you.',
  },
  {
    step: '02',
    title: 'Design the plan',
    description:
      'We agree on a clear scope, realistic priorities, and simple remote workflows—whether that means structuring a new storefront or setting up a weekly content rhythm.',
  },
  {
    step: '03',
    title: 'Deliver and improve',
    description:
      'We build, edit, publish, and refine based on real audience and customer feedback. You stay informed in plain language at every stage.',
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
  context: 'TikTok & Instagram management • 8-month collaboration',
  videoSrc: '/media/chef-mauro-testimonial.mp4',
  posterSrc: '/media/chef-mauro-poster.jpg',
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
  posterSrc: '/media/julis-way-poster.jpg',
  posterWidth: 480,
  posterHeight: 852,
  captionsSrc: '/media/julis-way-captions.vtt',
  durationLabel: '0:46',
  quote:
    "He built my website and did a fabulous job with that. He's smart, he's quite capable with marketing — he's multi-talented, so give him a whirl.",
  transcript:
    "This wonderful gentleman by the name of Timothy has been helping me to market the Vegan Love Burger. And he's probably going to help me market the Love Crackers as well. Love Crackers has been around for about three years, but the Vegan Love Burger is brand new. He built my website and did a fabulous job with that. Please check it out, it's veganloveburger.com. And check out Timothy, he's a really sweet guy, he's young, he's smart, he's quite capable with marketing and he can probably draw your logo for you. He's multi-talented so give him a whirl, he's very reasonable.",
};
