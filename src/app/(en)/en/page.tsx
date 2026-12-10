import type { Metadata } from 'next';
import Body from '@/locales/en/Body';
import Effects from '@/locales/en/Effects';
import { jsonLd } from '@/locales/en/jsonld';
import JsonLd from '@/components/JsonLd';
import { alternates } from '@/lib/site';

export const metadata: Metadata = {
  // title = search results (keyword first). openGraph/twitter title = share previews (brand first), decided 2026-12-10.
  // Search result and share preview text. Source of truth: 향나무집_검색결과_title_description.md (2026-12-07).
  // Do not copy <title> from the static landing HTML: the artifact host overwrites it with a working name.
  title: "Busan Gopchang & Korean BBQ near Gwangalli | Hyangnamujip",
  description: "Charcoal-grilled beef tripe and gopchang since 1982, cooked at your table by our staff. English menu, private rooms. 10 min walk to Gwangalli Beach.",
  alternates: alternates('/en'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/en',
    siteName: 'Hyangnamujip',
    title: "Hyangnamujip | Busan Gopchang & Korean BBQ near Gwangalli",
    description: "Charcoal-grilled beef tripe and gopchang since 1982, cooked at your table by our staff. English menu, private rooms. 10 min walk to Gwangalli Beach.",
    // images: og:image not decided yet
  },
  twitter: {
    card: 'summary',
    title: "Hyangnamujip | Busan Gopchang & Korean BBQ near Gwangalli",
    description: "Charcoal-grilled beef tripe and gopchang since 1982, cooked at your table by our staff. English menu, private rooms. 10 min walk to Gwangalli Beach.",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Body />
      <Effects />
    </>
  );
}
