import type { Metadata } from 'next';
import Body from '@/locales/ko/Body';
import Effects from '@/locales/ko/Effects';
import { jsonLd } from '@/locales/ko/jsonld';
import JsonLd from '@/components/JsonLd';
import { alternates } from '@/lib/site';

export const metadata: Metadata = {
  // title = search results (keyword first). openGraph/twitter title = share previews (brand first), decided 2026-12-10.
  // Search result and share preview text. Source of truth: 향나무집_검색결과_title_description.md (2026-12-07).
  // Do not copy <title> from the static landing HTML: the artifact host overwrites it with a working name.
  title: "부산 광안리·남천동 양곱창 | 향나무집",
  description: "1982년 개업, 블루리본 서베이 수록. 특양·양·대창·곱창을 직원이 구워드려요. 5인·12인·20인 이상 룸, 남천역 도보 5분, 광안리해수욕장 도보 10분.",
  alternates: alternates('/'),
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: '/',
    siteName: '향나무집',
    title: "향나무집 | 부산 광안리·남천동 양곱창",
    description: "1982년 개업, 블루리본 서베이 수록. 특양·양·대창·곱창을 직원이 구워드려요. 5인·12인·20인 이상 룸, 남천역 도보 5분, 광안리해수욕장 도보 10분.",
    // images: og:image not decided yet
  },
  twitter: {
    card: 'summary',
    title: "향나무집 | 부산 광안리·남천동 양곱창",
    description: "1982년 개업, 블루리본 서베이 수록. 특양·양·대창·곱창을 직원이 구워드려요. 5인·12인·20인 이상 룸, 남천역 도보 5분, 광안리해수욕장 도보 10분.",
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
