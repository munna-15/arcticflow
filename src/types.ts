// Shared types that keep every config file safe and consistent.

export type IconName =
  | "snowflake" | "flame" | "wrench" | "fan" | "thermostat" | "leaf" | "wind"
  | "alert" | "phone" | "clock" | "mapPin" | "mail" | "check" | "arrow"
  | "shield" | "clipboard" | "calendar" | "truck" | "menu" | "x" | "chevron";

export interface ImageAsset {
  /** Public path, e.g. /images/hero.webp */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Short description of the ideal photo (used for placeholder + manifest). */
  brief: string;
  /** True while the file is a generated placeholder, not final photography. */
  placeholder?: boolean;
  /** Visual motif for the generated placeholder. */
  motif?: IconName;
  tone?: "navy" | "blue" | "warm" | "before" | "after";
}

export type ImageKey = string;

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  industry: string;
  url: string;
  locationLabel: string;
  agency: { name: string; url?: string };
  isDemo: boolean;
  demoNotice: string;
  copyrightHolder: string;
  logoText: { primary: string; secondary: string };
  /** Optional logo image. When set, replaces the text/SVG mark. */
  logoImage?: { src: string; width: number; height: number; alt: string };
}

export interface BrandConfig {
  colors: {
    navy: string; navyDeep: string; ink: string; paper: string; paperWarm: string;
    mist: string; line: string; blue: string; blueSoft: string; accent: string; accentDark: string;
  };
  fonts: {
    heading: string; body: string;
    googleFontsHref: string;
  };
  radius: string;
}

export interface NavLink { label: string; href: string; children?: NavLink[] }

export interface NavigationConfig {
  header: NavLink[];
  headerCta: { label: string; href: string };
  footerGroups: { title: string; links: NavLink[] }[];
  legalLinks: NavLink[];
  mobileBar: { call: string; request: string };
}

export interface ContactConfig {
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  address: { street: string; city: string; region: string; postal: string };
  emergencyLabel: string;
  emergencyNote: string;
  ctaLabels: { requestService: string; callNow: string; exploreServices: string; getEstimate: string };
  /** Endpoint for a real form backend. Leave empty to keep the demo behaviour. */
  formEndpoint: string;
  formDemoNotice: string;
}

export interface ServiceFaq { question: string; answer: string }

export interface ServiceConfig {
  id: string;
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: IconName;
  image: ImageKey;
  problems: string[];
  benefits: string[];
  process: string[];
  cta: string;
  faqIds: string[];
}

export interface ProjectConfig {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  image: ImageKey;
  before?: ImageKey;
  after?: ImageKey;
  scope: string[];
}

export interface TestimonialConfig {
  id: string;
  quote: string;
  label: string;
  context: string;
  rating?: number;
}

export interface FaqConfig { id: string; category: string; question: string; answer: string }

export interface ServiceAreaConfig {
  intro: string;
  note: string;
  regions: { state: string; stateCode: string; cities: string[]; coverage: string }[];
}

export interface HoursConfig {
  note: string;
  rows: { days: string; hours: string }[];
  emergency: { headline: string; body: string };
}

export interface SeoPage { title: string; description: string; path: string; image?: ImageKey }

export interface SeoConfig {
  titleTemplate: string;
  defaultTitle: string;
  defaultDescription: string;
  locale: string;
  twitterCard: "summary_large_image" | "summary";
  ogImage: ImageKey;
  pages: Record<"home" | "services" | "about" | "projects" | "contact", SeoPage>;
}

export interface ResolvedImage { src: string; alt: string; ready: boolean }
