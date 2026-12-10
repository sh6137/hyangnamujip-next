import type { Metadata } from 'next';
import Body from '@/locales/zh-tw/Body';
import Effects from '@/locales/zh-tw/Effects';
import { jsonLd } from '@/locales/zh-tw/jsonld';
import JsonLd from '@/components/JsonLd';
import { alternates } from '@/lib/site';

export const metadata: Metadata = {
  // title = search results (keyword first). openGraph/twitter title = share previews (brand first), decided 2026-12-10.
  // Search result and share preview text. Source of truth: 향나무집_검색결과_title_description.md (2026-12-07).
  // Do not copy <title> from the static landing HTML: the artifact host overwrites it with a working name.
  title: "釜山廣安里美食・韓式烤腸｜香木家烤腸",
  description: "1982年創立，廣安里旁的韓式烤肉・烤牛腸老店。店員全程代烤，有中文菜單、會說中文的店員，5〜20人以上包廂。南川站步行5分鐘，廣安里海水浴場步行10分鐘。",
  alternates: alternates('/zh-tw'),
  openGraph: {
    type: 'website',
    locale: 'zh_TW',
    url: '/zh-tw',
    siteName: '香木家烤腸',
    title: "香木家烤腸｜釜山廣安里美食・韓式烤腸",
    description: "1982年創立，廣安里旁的韓式烤肉・烤牛腸老店。店員全程代烤，有中文菜單、會說中文的店員，5〜20人以上包廂。南川站步行5分鐘，廣安里海水浴場步行10分鐘。",
    // images: og:image not decided yet
  },
  twitter: {
    card: 'summary',
    title: "香木家烤腸｜釜山廣安里美食・韓式烤腸",
    description: "1982年創立，廣安里旁的韓式烤肉・烤牛腸老店。店員全程代烤，有中文菜單、會說中文的店員，5〜20人以上包廂。南川站步行5分鐘，廣安里海水浴場步行10分鐘。",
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
