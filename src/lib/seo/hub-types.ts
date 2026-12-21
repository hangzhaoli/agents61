export type SeoFaq = { question: string; answer: string };
export type SeoLink = { label: string; href: string };
/** body may use blank-line breaks (\n\n) for multi-paragraph 干货 */
export type SeoSection = { heading: string; body: string };

/** Image + text alternating band for visual SEO hubs */
export type SeoBand = {
  eyebrow: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  /** When omitted, layout alternates by index */
  reverse?: boolean;
  cta?: { href: string; label: string };
};

export type SeoHub = {
  slug: string;
  path: string;
  keyword: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  intro: string;
  bullets: string[];
  sections: SeoSection[];
  faqs: SeoFaq[];
  related: SeoLink[];
  /** Optional explicit 图文 bands; otherwise derived from sections */
  bands?: SeoBand[];
  /** classic = narrow article; visual = full-bleed image+text (default visual) */
  layout?: 'classic' | 'visual';
  ctaTitle?: string;
  ctaBody?: string;
  ctaHref?: string;
  ctaGuestHref?: string;
};

export type CompareRow = { feature: string; a61: string; competitor: string };

export type CompareHub = {
  slug: string;
  competitor: string;
  keyword: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  intro: string;
  whenCompetitorWins: string;
  whenA61Wins: string;
  rows: CompareRow[];
  /** Optional narrative sections between the table and FAQs */
  sections?: SeoSection[];
  faqs: SeoFaq[];
  related: SeoLink[];
  /** End-of-page register CTA overrides */
  ctaTitle?: string;
  ctaBody?: string;
  ctaHref?: string;
  ctaGuestHref?: string;
};

export type LearnGuide = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  minutes: number;
  intro?: string;
  steps: { heading: string; body: string }[];
  next: SeoLink[];
  ctaTitle?: string;
  ctaBody?: string;
  ctaHref?: string;
  ctaGuestHref?: string;
};
