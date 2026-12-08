import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import '@/locales/zh-cn/page.css';
import { sharedMetadata } from '@/lib/site';
import Analytics from '@/components/Analytics';

// Each language has its own root layout so that <html lang> is correct and
// page-specific CSS never leaks between languages.
// metadataBase, favicon and site-verification tags (Naver / Google / Bing) live in src/lib/site.ts
export const metadata: Metadata = sharedMetadata;

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hans-CN">
      <head>
        <link rel="preload" as="image" href="/assets/hero_poster_v3.jpg" />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
