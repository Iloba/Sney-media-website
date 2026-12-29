export type ImageSlotId =
  | 'heroPrimary'
  | 'heroSecondary'
  | 'servicesFeature'
  | 'veganYesCaseStudy'
  | 'julisWayCaseStudy'
  | 'aboutAgency';

export interface EditorialImageConfig {
  id: ImageSlotId;
  src: string;
  filename: string;
  placement: string;
  recommendedWidth: number;
  recommendedHeight: number;
  aspectRatio: string;
  alt: string;
  objectPosition?: string;
}

/**
 * Central image configuration for Sney Media.
 *
 * To replace any temporary placeholder with your final photography:
 * 1. Drop your optimised JPG or WebP into `public/images/slots/` using the exact
 *    `filename` listed below (recommended), OR
 * 2. Update the `src` and `alt` fields here in one place.
 */
export const EDITORIAL_IMAGES: Record<ImageSlotId, EditorialImageConfig> = {
  heroPrimary: {
    id: 'heroPrimary',
    src: '/images/slots/hero-primary.jpg',
    filename: 'public/images/slots/hero-primary.jpg',
    placement: 'Homepage hero — primary vertical editorial image',
    recommendedWidth: 1200,
    recommendedHeight: 1500,
    aspectRatio: '4 / 5',
    alt: 'TikTok analytics screenshot showing 138K post views, 6,488 likes, and 77.4% For You reach managed by Sney Media',
    objectPosition: 'center center',
  },
  heroSecondary: {
    id: 'heroSecondary',
    src: '/images/slots/hero-secondary.webp',
    filename: 'public/images/slots/hero-secondary.webp',
    placement: 'Homepage hero — secondary offset landscape image',
    recommendedWidth: 1448,
    recommendedHeight: 1086,
    aspectRatio: '4 / 3',
    alt: 'Smartphone notification showing a new online store order received, representing e-commerce growth',
    objectPosition: 'center center',
  },
  servicesFeature: {
    id: 'servicesFeature',
    src: '/images/slots/services-feature.webp',
    filename: 'public/images/slots/services-feature.webp',
    placement: 'Services section — wide landscape editorial photograph',
    recommendedWidth: 1448,
    recommendedHeight: 1086,
    aspectRatio: '4 / 3',
    alt: "Juli's Way e-commerce website showcased on a laptop, designed and built by Sney Media",
    objectPosition: 'center center',
  },
  veganYesCaseStudy: {
    id: 'veganYesCaseStudy',
    src: '/images/slots/vegan-yes-case-study.jpg',
    filename: 'public/images/slots/vegan-yes-case-study.jpg',
    placement: 'Vegan Yes case study — featured client & social media showcase',
    recommendedWidth: 1600,
    recommendedHeight: 1200,
    aspectRatio: '4 / 3',
    alt: 'Vegan Yes London social media and hospitality showcase',
    objectPosition: 'center center',
  },
  julisWayCaseStudy: {
    id: 'julisWayCaseStudy',
    src: '/images/slots/julis-way-case-study.jpg',
    filename: 'public/images/slots/julis-way-case-study.jpg',
    placement: "Juli's Way case study — featured e-commerce showcase",
    recommendedWidth: 1600,
    recommendedHeight: 1200,
    aspectRatio: '4 / 3',
    alt: "Juli's Way US e-commerce website showcase",
    objectPosition: 'center center',
  },
  aboutAgency: {
    id: 'aboutAgency',
    src: '/images/slots/about-agency.jpg',
    filename: 'public/images/slots/about-agency.jpg',
    placement: 'About Sney Media — landscape agency & studio environment image',
    recommendedWidth: 1800,
    recommendedHeight: 1125,
    aspectRatio: '16 / 10',
    alt: 'Sney Media digital agency workspace and creative process',
    objectPosition: 'center center',
  },
};
