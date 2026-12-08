import type { Metadata } from 'next';

// ---------------------------------------------------------------------------
// Site-wide settings. Values here are the defaults used when no environment
// variable is set, so the site is correct even if hosting env vars are missing.
// ---------------------------------------------------------------------------

/** Production domain. Override with NEXT_PUBLIC_SITE_URL (no trailing slash). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://hyangnamujip.com').replace(/\/$/, '');

/** GA4 measurement ID (stream "향나무집 웹사이트"). Override with NEXT_PUBLIC_GA_ID. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-D7HDG3FZ7E';

/** Naver Search Advisor ownership tag (content value only). */
export const NAVER_SITE_VERIFICATION = 'd9c917edf84b7c31a43fc28ecbb30c2dc7d68e14';

/**
 * Google Search Console (URL-prefix property, HTML tag method) and Bing Webmaster
 * Tools (HTML meta tag method). Paste only the content="..." value, either here
 * or in the env vars. Empty = tag not rendered.
 */
export const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '';
export const BING_SITE_VERIFICATION = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || '';

/** Official map pages of the restaurant. */
export const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/tQ8NtBrm9z5Z7ij57';
export const NAVER_MAP_URL = 'https://naver.me/xpr1zBIL';

export const LANGUAGES = {
  ko: '/',
  en: '/en',
  ja: '/ja',
  'zh-Hant': '/zh-tw',
  'zh-Hans': '/zh-cn',
} as const;

export function alternates(path: string) {
  return {
    canonical: path,
    languages: { ...LANGUAGES, 'x-default': '/en' },
  };
}

/** Metadata shared by every language's root layout. */
export const sharedMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  verification: {
    ...(GOOGLE_SITE_VERIFICATION ? { google: GOOGLE_SITE_VERIFICATION } : {}),
    other: {
      'naver-site-verification': NAVER_SITE_VERIFICATION,
      ...(BING_SITE_VERIFICATION ? { 'msvalidate.01': BING_SITE_VERIFICATION } : {}),
    },
  },
};
