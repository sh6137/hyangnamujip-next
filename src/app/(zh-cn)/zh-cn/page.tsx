import type { Metadata } from 'next';
import Body from '@/locales/zh-cn/Body';
import Effects from '@/locales/zh-cn/Effects';
import { jsonLd } from '@/locales/zh-cn/jsonld';
import JsonLd from '@/components/JsonLd';
import { alternates } from '@/lib/site';

export const metadata: Metadata = {
  // title = search results (keyword first). openGraph/twitter title = share previews (brand first), decided 2026-12-10.
  // Search result and share preview text. Source of truth: 향나무집_검색결과_title_description.md (2026-12-07).
  // Do not copy <title> from the static landing HTML: the artifact host overwrites it with a working name.
  title: "釜山广安里美食・韩式烤牛肠｜香木家烤肠",
  description: "1982年创立，釜山广安里旁的韩式烤肉・烤牛肠老店。店员全程代烤，有中文菜单、会说中文的店员，5〜20人以上包间。南川站步行5分钟，广安里海水浴场步行10分钟。",
  alternates: alternates('/zh-cn'),
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: '/zh-cn',
    siteName: '香木家烤肠',
    title: "香木家烤肠｜釜山广安里美食・韩式烤牛肠",
    description: "1982年创立，釜山广安里旁的韩式烤肉・烤牛肠老店。店员全程代烤，有中文菜单、会说中文的店员，5〜20人以上包间。南川站步行5分钟，广安里海水浴场步行10分钟。",
    // images: og:image not decided yet
  },
  twitter: {
    card: 'summary',
    title: "香木家烤肠｜釜山广安里美食・韩式烤牛肠",
    description: "1982年创立，釜山广安里旁的韩式烤肉・烤牛肠老店。店员全程代烤，有中文菜单、会说中文的店员，5〜20人以上包间。南川站步行5分钟，广安里海水浴场步行10分钟。",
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
