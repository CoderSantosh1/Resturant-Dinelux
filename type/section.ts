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
  bgImageAlt: string;
  primaryBtnText: string;
  primaryBtnLink: string;
  secondaryBtnText: string;
  secondaryBtnLink: string;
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
  /** URL part of the dish page: /menu/<slug> */
  slug: string;
  ingredients: string[];
  /** codes from DietaryData.legend, e.g. "V", "GF" */
  dietary: string[];
  allergens: string[];
}

export interface MenuCatalogData {
  currency: string;
  categories: string[];
  searchPlaceholder: string;
  emptyText: string;
  enquireText: string;
  viewText: string;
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
  /** page to open after a successful submit, e.g. /thank-you */
  redirectTo?: string;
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
  /** page to open after a successful submit, e.g. /thank-you */
  redirectTo?: string;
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
  /** page to open after a successful submit, e.g. /thank-you */
  redirectTo?: string;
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

export interface LegalData {
  lastUpdated: string;
  contactEmail: string;
  sections: Array<{
    heading: string;
    text: string;
  }>;
}

export interface EnquiryData {
  tagline: string;
  title: string;
  description: string;
  subjectValue: string;
  messageTemplate: string;
}

/* ---------------- added pages ---------------- */

export interface DishDetailData {
  backText: string;
  backLink: string;
  ingredientsTitle: string;
  dietaryTitle: string;
  allergensTitle: string;
  noAllergensText: string;
  enquireText: string;
  reserveText: string;
  reserveLink: string;
  dietaryLink: string;
  dietaryLinkText: string;
  relatedTitle: string;
  relatedLimit: number;
}

export interface DietaryData {
  tagline: string;
  title: string;
  text: string;
  legend: Array<{
    code: string;
    label: string;
    description: string;
  }>;
  tableTitle: string;
  columns: {
    dish: string;
    category: string;
    dietary: string;
    allergens: string;
  };
  noneText: string;
  noteTitle: string;
  note: string;
  btnText: string;
  btnLink: string;
}

export interface DrinksData {
  tagline: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  groups: Array<{
    title: string;
    items: Array<{
      name: string;
      description: string;
      note: string;
    }>;
  }>;
  note: string;
}

export interface SetMenusData {
  tagline: string;
  title: string;
  text: string;
  menus: Array<{
    name: string;
    time: string;
    image: string;
    imageAlt: string;
    courses: Array<{
      course: string;
      dish: string;
    }>;
    note: string;
    featured?: boolean;
  }>;
  featuredText: string;
  btnText: string;
  btnLink: string;
}

export interface StepsData {
  tagline: string;
  title: string;
  steps: Array<{
    title: string;
    text: string;
  }>;
}

export interface AwardsData {
  tagline: string;
  title: string;
  awards: Array<{
    year: string;
    title: string;
    organisation: string;
  }>;
}

export interface PressData {
  tagline: string;
  title: string;
  quotes: Array<{
    publication: string;
    quote: string;
    date: string;
  }>;
}

export interface CateringPackagesData {
  tagline: string;
  title: string;
  text: string;
  packages: Array<{
    name: string;
    serves: string;
    description: string;
    items: string[];
    featured?: boolean;
  }>;
  featuredText: string;
  btnText: string;
  btnLink: string;
}

export interface OccasionsData {
  tagline: string;
  title: string;
  text: string;
  occasions: Array<{
    title: string;
    image: string;
    imageAlt: string;
    text: string;
    includes: string[];
  }>;
  includesTitle: string;
  btnText: string;
  btnLink: string;
}

export interface ThankYouData {
  tagline: string;
  title: string;
  text: string;
  stepsTitle: string;
  steps: string[];
  image: string;
  imageAlt: string;
  primaryBtnText: string;
  primaryBtnLink: string;
  secondaryBtnText: string;
  secondaryBtnLink: string;
}

/* ---------------- derived item types ---------------- */

export type NavigationItem = HeaderData["navigation"][number];
export type BreadcrumbItem = PageBannerData["breadcrumbs"][number];
export type GalleryItem = GalleryData["images"][number];
export type LegalSection = LegalData["sections"][number];

/* ---------------- page template config ---------------- */

export interface PageSectionConfig {
  key: string;
  component: string;
}

export interface PageTemplateConfig {
  components: PageSectionConfig[];
  expand?: string;
}
