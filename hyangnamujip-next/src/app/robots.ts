import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// Everything is public. Search and AI-search crawlers are also listed by name so
// that a later "block all bots" rule elsewhere cannot silently shut them out.
// Note: a CDN/hosting "block AI bots" switch overrides this file. Keep it off.
const CRAWLERS = [
  'Googlebot', 'Bingbot', 'Yeti', // Google, Bing (ChatGPT search uses Bing), Naver
  'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', // OpenAI
  'PerplexityBot', 'Perplexity-User', // Perplexity
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User', // Anthropic
  'Google-Extended', 'Applebot', 'Applebot-Extended', 'DuckDuckBot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: CRAWLERS, allow: '/' },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
