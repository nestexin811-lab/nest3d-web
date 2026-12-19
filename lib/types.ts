export type Img = { url: string; alt: string; width?: number; height?: number } | null;

export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  number: string;
  title: string;
  short: string;
  description: string;
  bullets: string[];
  turnaround: string;
  ctaLabel: string;
  ctaHref: string;
  image: Img;
  imageLabel: string;
};

export type Project = {
  slug: string;
  title: string;
  service: "Still images" | "Walkthrough" | "Interactive VR" | "360° tour";
  category: string; // e.g. Exterior, Interior
  sector: string; // e.g. Residential tower
  city: string;
  country: string;
  summary: string;
  client: string;
  servicesDelivered: string;
  deliveredIn: string;
  brief: string;
  challenge: string;
  approach: string;
  heroImage: Img;
  beforeImage: Img;
  afterImage: Img;
  gallery: Img[];
  videoUrl?: string;
  results: { value: string; label: string }[];
  quote?: { text: string; name: string; role: string };
  featured?: boolean;
};

export type Post = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  readTime: string;
  publishedAt: string;
  image: Img;
  body: string[]; // paragraphs (Sanity: portable text rendered to paragraphs)
  featured?: boolean;
};

export type Industry = {
  slug: string;
  name: string;
  eyebrow: string;
  title: string;
  intro: string;
  short: string;
  heroLabel: string;
  reasons: { title: string; text: string }[];
  packages: { name: string; text: string; price: string }[];
  faqs: Faq[];
  ctaTitle: string;
  ctaText: string;
};

export type Market = {
  slug: string;
  country: string;
  currency: string;
  currencySymbol: string;
  title: string;
  intro: string;
  hours: string;
  timeline: { label: string; time: string }[];
  prices: { name: string; price: string; text: string }[];
  faqs: Faq[];
};

export type TeamMember = { name: string; role: string; photo: Img };

export type Testimonial = { text: string; name: string; role: string };

export type LandingPage = {
  slug: string;
  campaign: string;
  eyebrow: string;
  title: string;
  offer: string;
  subline: string;
  ticks: string[];
  reasons: { title: string; text: string }[];
  faqs: Faq[];
  quote: Testimonial;
  closingTitle: string;
  background: Img;
};

export type Settings = {
  email: string;
  whatsapp: string; // digits incl. country code
  whatsappDisplay: string;
  offices: { name: string; address: string }[];
  stats: { value: string; label: string }[];
  replyWithin: string;
  clientLogos: Img[];
  showreelUrl?: string;
  demo360Url: string;
  bookCallUrl: string;
};
