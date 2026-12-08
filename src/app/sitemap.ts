import type { MetadataRoute } from 'next';
import { SITE_URL, LANGUAGES } from '@/lib/site';

const abs = (p: string) => (p === '/' ? SITE_URL : `${SITE_URL}${p}`);

export default function sitemap(): MetadataRoute.Sitemap {
  const languages: Record<string, string> = { 'x-default': abs('/en') };
  for (const [lang, p] of Object.entries(LANGUAGES)) languages[lang] = abs(p);
  return Object.values(LANGUAGES).map((p) => ({
    url: abs(p),
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: p === '/' ? 1 : 0.8,
    alternates: { languages },
  }));
}
