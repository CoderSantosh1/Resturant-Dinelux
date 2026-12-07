// Explicit types for data/data.json
// Every section component receives `data` typed with one of these interfaces, so `next build`
// (TypeScript strict) fails if data.json is missing a field or has a wrong type.

/* ---------------- shared building blocks ---------------- */

export interface LinkItem {
  label: string;
  url: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface IconItem {
  icon: IconKey;
  title: string;
  description: string;
}

export interface InfoItem {
  icon: IconKey;
  title: string;
  value: string;
}

export interface SocialItem {
  platform: string;
  url: string;
}

export interface FormField {
  name: string;
  label: string;
  type: string;
  options?: string[];
  required?: boolean;
  full?: boolean;
  min?: number;
  placeholder?: string;
}

export type IconKey = string;

/* ---------------- common ---------------- */

export interface MetadataData {
  title: string;
  titleTemplate: string;
  description: string;
  language: string;
  themeColor: string;
}

export interface HeaderData {
  logoText: string;
  logoAccent: string;
  logoUrl: string;
  navigation: Array<{
    label: string;
    url: string;
    dropdown?: boolean;
    dropdownItems?: LinkItem[];
  }>;
  ctaText: string;
  ctaUrl: string;
  cartUrl: string;
  mobileMoreTitle: string;
}

export interface FooterData {
  logoText: string;
  logoAccent: string;
  logoUrl: string;
  description: string;
  columnTitles: {
    quickLinks: string;
    contact: string;
    newsletter: string;
  };
  quickLinks: LinkItem[];
  contact: ContactData;
  newsletter: {
    text: string;
    placeholder: string;
    buttonText: string;
    successMessage: string;
  };
  copyright: string;
  tagline: string;
  legalLinks: LinkItem[];
}

export interface ContactData {
  address: string;
  phone: string;
  email: string;
  hours: string;
  social: SocialItem[];
}

export interface NotFoundData {
  code: string;
  title: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
  secondaryButtonText: string;
  secondaryButtonUrl: string;
  bgImage: string;
}

/* ---------------- sections ---------------- */

export interface PageBannerData {
  title: string;
  tagline: string;
  backgroundImage: string;
  backgroundImageAlt: string;
  breadcrumbs: Array<{
    label: string;
    url?: string;
  }>;
}

export interface CtaBannerData {
  title: string;
  description: string;
  btnText: string;
  btnLink: string;
  bgImage: string;
}

export interface HomeHeroData {
  tagline: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  bgImage: string;
  heroImage: string;
  heroImageAlt: string;
  primaryBtnText: string;
  primaryBtnLink: string;
  secondaryBtnText: string;
  secondaryBtnLink: string;
  stats: StatItem[];
}

export interface FeaturesData {
  items: IconItem[];
}

export interface HomeAboutData {
  tagline: string;
  title: string;
  description: string;
  image1: string;
  image2: string;
  points: string[];
  btnText: string;
  btnLink: string;
}

export interface AboutStoryData {
  tagline: string;
  title: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
  stats: StatItem[];
}

export interface IconCardsData {
  tagline: string;
  title: string;
  items: IconItem[];
}

export interface TimelineData {
  tagline: string;
  title: string;
  items: Array<{
    year: string;
    text: string;
  }>;
}

export interface MenuItem {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface MenuCatalogData {
  currency: string;
  categories: string[];
  searchPlaceholder: string;
  emptyText: string;
  items: MenuItem[];
}

export interface MenuShowcaseData {
  showFilter: boolean;
  showSearch: boolean;
  tagline?: string;
  title?: string;
  limit?: number;
  btnText?: string;
  btnLink?: string;
  theme?: string;
  anchorId?: string;
  stickyBtnText?: string;
  stickyBtnLink?: string;
}

export interface OfferBannerData {
  badge: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  code: string;
  descriptionSuffix: string;
  btnText: string;
  btnLink: string;
  image: string;
  imageAlt: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio?: string;
}

export interface ChefsPreviewData {
  tagline: string;
  title: string;
  members: TeamMember[];
}

export interface TeamGridData {
  members: TeamMember[];
  staffTitle: string;
  staff: TeamMember[];
}

export interface TestimonialItem {
  name: string;
  image: string;
  text: string;
  rating: number;
}

export interface TestimonialData {
  tagline: string;
  title: string;
  testimonials: TestimonialItem[];
}

export interface TestimonialGridData {
  rating: string;
  ratingText: string;
  testimonials: TestimonialItem[];
}

export interface EventsBlogData {
  eventsTagline: string;
  eventsTitle: string;
  eventsLink: string;
  blogTagline: string;
  blogTitle: string;
  blogLimit: number;
}

export interface GalleryData {
  images: Array<{
    src: string;
    alt: string;
  }>;
}

export interface ChefProfileData {
  tagline: string;
  title: string;
  subtitle: string;
  description: string;
  signature: string;
  image: string;
  imageAlt: string;
  bgImage: string;
  social: SocialItem[];
  btnText: string;
  btnLink: string;
  stats: StatItem[];
}

export interface SignatureDishesData {
  tagline: string;
  title: string;
  itemIds: number[];
}

export interface ReservationData {
  tagline: string;
  title: string;
  description: string;
  bgImage: string;
  sideImage: string;
  sideImageAlt: string;
  fields: FormField[];
  submitText: string;
  successMessage: string;
  note: string;
}

export interface OrderHeroData {
  tagline: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  primaryBtnText: string;
  primaryBtnLink: string;
  secondaryBtnText: string;
  secondaryBtnLink: string;
  perks: Array<{
    icon: IconKey;
    text: string;
  }>;
}

export interface OffersData {
  btnText: string;
  btnLink: string;
  note: string;
  offers: Array<{
    title: string;
    description: string;
    code: string;
    image: string;
    gradient: string;
  }>;
}

export interface BlogItem {
  slug: string;
  title: string;
  date: string;
  category: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  readTime: string;
  content?: BlogBlock[];
}

export interface BlogListingData {
  readMoreText: string;
  blogs: BlogItem[];
}

export interface BlogBlock {
  type: string;
  text?: string;
  author?: string;
  items?: string[];
}

export interface BlogDetailData {
  backText: string;
  backLink: string;
  recentTitle: string;
  recentLimit: number;
  ctaTitle: string;
  ctaText: string;
  ctaBtnText: string;
  ctaBtnLink: string;
  tags: string[];
  content: BlogBlock[];
}

export interface ContactFormData {
  items: InfoItem[];
  formTitle: string;
  fields: FormField[];
  submitText: string;
  successMessage: string;
}

export interface MapData {
  title: string;
  embedUrl: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqData {
  faqs: FaqItem[];
  ctaTitle: string;
  ctaText: string;
  ctaBtnText: string;
  ctaBtnLink: string;
}

export interface FormSectionData {
  theme: string;
  title: string;
  tagline?: string;
  anchorId?: string;
  fields: FormField[];
  submitText: string;
  successMessage: string;
}

export interface EventItem {
  title: string;
  date: string;
  image: string;
  description: string;
}

export interface EventsListData {
  title: string;
  events: EventItem[];
}

export interface EventHostingData {
  title: string;
  image: string;
  imageAlt: string;
  eventTypes: string[];
  fields: FormField[];
  submitText: string;
  successMessage: string;
}

export interface HeroSimpleData {
  tagline: string;
  title: string;
  subtitle?: string;
  description: string;
  bgImage: string;
  btnText: string;
  btnLink: string;
}

export interface RoomsData {
  tagline: string;
  title: string;
  rooms: Array<{
    name: string;
    capacity: string;
    image: string;
  }>;
}

export interface LocationData {
  items: InfoItem[];
  btnText: string;
  btnLink: string;
  mapTitle: string;
  embedUrl: string;
}

export interface DirectionsData {
  title: string;
  items: Array<{
    title: string;
    text: string;
  }>;
}

export interface JobsData {
  anchorId: string;
  tagline: string;
  title: string;
  applyText: string;
  applyLink: string;
  jobs: Array<{
    title: string;
    type: string;
    location: string;
  }>;
}

export interface GiftCardsData {
  tagline: string;
  title: string;
  description: string;
  amounts: number[];
  defaultAmount: number;
  cardLabel: string;
  amountLabel: string;
  recipientPlaceholder: string;
  messagePlaceholder: string;
  btnText: string;
  note: string;
}

export interface LegalData {
  lastUpdated: string;
  contactEmail: string;
  sections: Array<{
    heading: string;
    text: string;
  }>;
}

export interface SitemapData {
  groups: Array<{
    title: string;
    links: LinkItem[];
  }>;
  blogGroupTitle: string;
}

export interface AuthData {
  bgImage: string;
  sideImage: string;
  promoText: string;
  login: {
    tab: string;
    title: string;
    subtitle: string;
    submitText: string;
    rememberText: string;
    forgotText: string;
    switchText: string;
    switchLabel: string;
    successMessage: string;
  };
  register: {
    tab: string;
    title: string;
    subtitle: string;
    submitText: string;
    agreeText: string;
    switchText: string;
    switchLabel: string;
    successMessage: string;
  };
}

export interface CartData {
  title: string;
  subtitle: string;
  checkoutTitle: string;
  checkoutSubtitle: string;
  emptyTitle: string;
  emptyText: string;
  emptyBtnText: string;
  emptyBtnLink: string;
  continueText: string;
  continueLink: string;
  summaryTitle: string;
  couponPlaceholder: string;
  coupons: Record<string, number>;
  taxRate: number;
  deliveryFee: number;
  freeDeliveryMin: number;
  freeDeliveryText: string;
  paymentMethods: string[];
  successTitle: string;
  successText: string;
  successBtnText: string;
  successBtnLink: string;
}

/* ---------------- derived item types ---------------- */

export type NavigationItem = HeaderData["navigation"][number];
export type BreadcrumbItem = PageBannerData["breadcrumbs"][number];
export type GalleryItem = GalleryData["images"][number];
export type OfferItem = OffersData["offers"][number];
export type RoomItem = RoomsData["rooms"][number];
export type JobItem = JobsData["jobs"][number];
export type LegalSection = LegalData["sections"][number];
export type SitemapGroup = SitemapData["groups"][number];

/* ---------------- page template config ---------------- */

export interface PageSectionConfig {
  key: string;
  component: string;
}

export interface PageTemplateConfig {
  components: PageSectionConfig[];
  expand?: string;
}
