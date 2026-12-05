import wanderlyData from "./wanderly.json";

export type RawWanderlyData = typeof wanderlyData;

export interface SectionProps<T = unknown> {
  data?: T;
  className?: string;
  contentClassName?: string;
  variant?: string;
  isEditable?: boolean;
  onUpdate?: (newData: Partial<T>) => void;
}

const sec = wanderlyData.WanderlyTravel.sections;

export type WanderlyBrandData = typeof sec.Brand.variants.WanderlyBrand1;
export type WanderlyHeaderData = typeof sec.Header.variants.WanderlyHeader1;
export type WanderlyBannerData = typeof sec.Banner.variants.WanderlyBanner1;
export type WanderlyStatsData = typeof sec.Stats.variants.WanderlyStats1;
export type WanderlyAboutData = typeof sec.AboutSection.variants.WanderlyAbout1;
export type WanderlyDestinationsData = typeof sec.Destinations.variants.WanderlyDestinations1;
export type WanderlyPackagesData = typeof sec.Packages.variants.WanderlyPackages1;
export type WanderlyTestimonialData = typeof sec.Testimonial.variants.WanderlyTestimonial1;
export type WanderlyFaqData = typeof sec.Faq.variants.WanderlyFaq1;
export type WanderlyContactData = typeof sec.Contact.variants.WanderlyContact1;
export type WanderlyFooterData = typeof sec.Footer.variants.WanderlyFooter1;

export const site = {
  brand: sec.Brand.variants.WanderlyBrand1,
  navbar: sec.Header.variants.WanderlyHeader1,
  banner: sec.Banner.variants.WanderlyBanner1,
  stats: sec.Stats.variants.WanderlyStats1,
  about: sec.AboutSection.variants.WanderlyAbout1,
  destinations: sec.Destinations.variants.WanderlyDestinations1,
  packages: sec.Packages.variants.WanderlyPackages1,
  testimonial: sec.Testimonial.variants.WanderlyTestimonial1,
  faq: sec.Faq.variants.WanderlyFaq1,
  contact: sec.Contact.variants.WanderlyContact1,
  footer: sec.Footer.variants.WanderlyFooter1,
};

export default wanderlyData;