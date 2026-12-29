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
  srcSet?: string;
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
 * To replace any visual with updated photography:
 * 1. Drop your optimised WebP into `public/images/slots/` using the exact
 *    `filename` listed below (and update its smaller responsive variant if used), OR
 * 2. Update the `src`, `srcSet`, and `alt` fields here in one place.
 */
export const EDITORIAL_IMAGES: Record<ImageSlotId, EditorialImageConfig> = {
  heroPrimary: {
    id: 'heroPrimary',
    src: '/images/slots/hero-primary.webp',
    srcSet: '/images/slots/hero-primary-720w.webp 720w, /images/slots/hero-primary.webp 1200w',
    filename: 'public/images/slots/hero-primary.webp',
    placement: 'Homepage hero — primary vertical editorial image',
    recommendedWidth: 1200,
    recommendedHeight: 1500,
    aspectRatio: '4 / 5',
    alt: 'TikTok analytics dashboard showing 138K post views, 6,488 likes, and 77.4% For You reach from a Sney Media social media campaign',
    objectPosition: 'center center',
  },
  heroSecondary: {
    id: 'heroSecondary',
    src: '/images/slots/hero-secondary.webp',
    srcSet: '/images/slots/hero-secondary-720w.webp 720w, /images/slots/hero-secondary.webp 1448w',
    filename: 'public/images/slots/hero-secondary.webp',
    placement: 'Homepage hero — secondary offset landscape image',
    recommendedWidth: 1448,
    recommendedHeight: 1086,
    aspectRatio: '4 / 3',
    alt: 'Smartphone notification reading New order received, representing e-commerce website growth',
    objectPosition: 'center center',
  },
  servicesFeature: {
    id: 'servicesFeature',
    src: '/images/slots/services-feature.webp',
    srcSet: '/images/slots/services-feature-800w.webp 800w, /images/slots/services-feature.webp 1448w',
    filename: 'public/images/slots/services-feature.webp',
    placement: 'Services section — wide landscape editorial photograph',
    recommendedWidth: 1448,
    recommendedHeight: 1086,
    aspectRatio: '4 / 3',
    alt: "Juli's Way plant-based e-commerce website displayed on a laptop, designed and built by Sney Media",
    objectPosition: 'center center',
  },
  veganYesCaseStudy: {
    id: 'veganYesCaseStudy',
    src: '/images/slots/vegan-yes-case-study.webp',
    srcSet: '/images/slots/vegan-yes-case-study-800w.webp 800w, /images/slots/vegan-yes-case-study.webp 1400w',
    filename: 'public/images/slots/vegan-yes-case-study.webp',
    placement: 'Vegan Yes case study — featured client & social media showcase',
    recommendedWidth: 1400,
    recommendedHeight: 1050,
    aspectRatio: '4 / 3',
    alt: 'Chef Mauro of Vegan Yes in London holding plant-based sushi beside a spread of Korean-Italian vegan dishes',
    objectPosition: 'center center',
  },
  julisWayCaseStudy: {
    id: 'julisWayCaseStudy',
    src: '/images/slots/julis-way-case-study.webp',
    srcSet: '/images/slots/julis-way-case-study-800w.webp 800w, /images/slots/julis-way-case-study.webp 1448w',
    filename: 'public/images/slots/julis-way-case-study.webp',
    placement: "Juli's Way case study — featured e-commerce showcase",
    recommendedWidth: 1448,
    recommendedHeight: 1086,
    aspectRatio: '4 / 3',
    alt: "Juli's Way US e-commerce website displayed on a laptop, built and maintained by Sney Media",
    objectPosition: 'center center',
  },
  aboutAgency: {
    id: 'aboutAgency',
    src: '/images/slots/about-agency.webp',
    srcSet: '/images/slots/about-agency-640w.webp 640w, /images/slots/about-agency.webp 1000w',
    filename: 'public/images/slots/about-agency.webp',
    placement: 'About Sney Media — landscape agency & studio environment image',
    recommendedWidth: 1000,
    recommendedHeight: 726,
    aspectRatio: '4 / 3',
    alt: 'Overhead desk view of a laptop and notebook used to plan website design and digital marketing strategy',
    objectPosition: 'center center',
  },
};
