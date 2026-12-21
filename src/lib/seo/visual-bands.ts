import type { SeoHub, SeoSection } from '@/lib/seo/hub-types';

export type SeoVisualBand = {
  eyebrow: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  reverse: boolean;
  cta?: { href: string; label: string };
};

const IMAGES = [
  '/home-cards/ask.jpg',
  '/home-cards/ideas.jpg',
  '/home-cards/paper.jpg',
  '/home-cards/strategies.jpg',
  '/home-cards/crypto.jpg',
  '/home-cards/private.jpg',
] as const;

/** Build alternating image+text bands from hub sections (or explicit hub.bands). */
export function bandsForHub(hub: SeoHub): SeoVisualBand[] {
  if (hub.bands?.length) {
    return hub.bands.map((b, i) => ({
      ...b,
      reverse: b.reverse ?? i % 2 === 1,
    }));
  }
  return hub.sections.map((s, i) => bandFromSection(s, hub, i));
}

function bandFromSection(s: SeoSection, hub: SeoHub, i: number): SeoVisualBand {
  const image = IMAGES[i % IMAGES.length];
  return {
    eyebrow: hub.keyword,
    title: s.heading,
    body: s.body,
    image,
    alt: `${hub.h1} — ${s.heading}`,
    reverse: i % 2 === 1,
    cta: hub.ctaHref
      ? { href: hub.ctaHref, label: hub.ctaTitle?.slice(0, 40) || 'Open the desk' }
      : { href: '/dashboard', label: 'Open the desk' },
  };
}
