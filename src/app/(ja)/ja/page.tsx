import type { Metadata } from 'next';
import Body from '@/locales/ja/Body';
import Effects from '@/locales/ja/Effects';
import { jsonLd } from '@/locales/ja/jsonld';
import JsonLd from '@/components/JsonLd';
import { alternates } from '@/lib/site';

export const metadata: Metadata = {
  // title = search results (keyword first). openGraph/twitter title = share previews (brand first), decided 2026-12-10.
  // Search result and share preview text. Source of truth: 향나무집_검색결과_title_description.md (2026-12-07).
  // Do not copy <title> from the static landing HTML: the artifact host overwrites it with a working name.
  title: "釜山のホルモン焼き・ヤンコプチャン｜ヒャンナムチプ",
  description: "1982年創業。ミノ・シマチョウ・マルチョウをスタッフが炭火で焼き上げる、清潔な焼肉店。西面・海雲台から地下鉄2号線で一本、南川駅から徒歩5分。日本語メニューあり。",
  alternates: alternates('/ja'),
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    url: '/ja',
    siteName: 'ヒャンナムチプ',
    title: "ヒャンナムチプ｜釜山のホルモン焼き・ヤンコプチャン",
    description: "1982年創業。ミノ・シマチョウ・マルチョウをスタッフが炭火で焼き上げる、清潔な焼肉店。西面・海雲台から地下鉄2号線で一本、南川駅から徒歩5分。日本語メニューあり。",
    // images: og:image not decided yet
  },
  twitter: {
    card: 'summary',
    title: "ヒャンナムチプ｜釜山のホルモン焼き・ヤンコプチャン",
    description: "1982年創業。ミノ・シマチョウ・マルチョウをスタッフが炭火で焼き上げる、清潔な焼肉店。西面・海雲台から地下鉄2号線で一本、南川駅から徒歩5分。日本語メニューあり。",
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
