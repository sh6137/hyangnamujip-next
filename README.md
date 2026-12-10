# 향나무집 랜딩페이지 (Next.js + Tailwind CSS)

부산 남천동 양곱창 전문점 **향나무집**의 다국어 랜딩페이지예요.
승인된 정적 HTML 랜딩페이지 5개 언어판을 Next.js(App Router) 프로젝트로 옮긴 코드입니다.

| 경로 | 언어 |
|---|---|
| `/` | 한국어 |
| `/en` | 영어 |
| `/ja` | 일본어 |
| `/zh-tw` | 중국어 번체 (대만) |
| `/zh-cn` | 중국어 간체 (중국) |

## 실행

Node.js 20.9 이상이 필요해요.

```bash
npm install
cp .env.example .env.local   # 선택: 기본값이 src/lib/site.ts에 있어요
npm run dev                  # http://localhost:3000
npm run build && npm start   # 프로덕션 빌드 확인
```

모든 페이지는 빌드 시 정적 HTML로 생성돼요(SSG). Vercel 등에 그대로 배포할 수 있어요.

## 기술 스택

- Next.js 16 (App Router, TypeScript)
- React 19
- Tailwind CSS 4 (`@tailwindcss/postcss`)

## 폴더 구조

```
src/
  app/
    (ko)/layout.tsx, page.tsx          → /
    (en)/layout.tsx, en/page.tsx       → /en
    (ja)/layout.tsx, ja/page.tsx       → /ja
    (zh-tw)/layout.tsx, zh-tw/page.tsx → /zh-tw
    (zh-cn)/layout.tsx, zh-cn/page.tsx → /zh-cn
  locales/<언어>/
    Body.tsx     페이지 마크업 (JSX)
    Effects.tsx  스크롤 등장 효과, 아코디언, 주소 복사, 관광지 캐러셀, 하단 고정 버튼
    page.css     해당 언어 전용 스타일 + 글꼴(@font-face)
    jsonld.ts    구조화 데이터 (Restaurant, FAQPage)
  styles/
    globals.css   공통 스타일 진입점
    tailwind.css  Tailwind 설정 + 디자인 토큰 연결
    tokens.css    디자인 토큰 (색, 간격, 라운드 등)
    bundle.css    디자인 시스템 공통 스타일
  lib/site.ts     도메인, hreflang 설정
  components/JsonLd.tsx
public/
  assets/   사진, 영상, 로고, 약도 SVG
  fonts/    Pretendard, LINE Seed JP·TW, Pretendard JP, MiSans
```

- **언어마다 루트 레이아웃이 따로 있어요(route group).** 그래서 `<html lang>`이 언어별로 정확하고, 언어별 CSS가 다른 언어 페이지에 섞이지 않아요.
- 언어 전환 링크는 일반 `<a>`라서 언어를 바꿀 때 페이지를 새로 불러와요. 이것도 CSS가 섞이지 않게 하려는 의도예요.

## 스타일 구성 (중요)

**원본과 화면이 똑같이 나오는 것**을 최우선으로 옮겼어요.

- 마크업과 클래스 이름은 원본 HTML과 1:1로 같아요.
- 원본 CSS(`tokens.css`, `bundle.css`, 언어별 `page.css`)를 그대로 쓰고 있어요.
- 5개 언어 모두 PC(1440px)와 모바일(390px)에서 원본 페이지와 전체 화면을 픽셀 단위로 비교했고, 차이가 0이에요.

Tailwind는 이 위에 함께 쓸 수 있게 설정돼 있어요.

- **Preflight(Tailwind 기본 리셋)는 넣지 않았어요.** `bundle.css`에 자체 리셋이 있어서, Preflight를 추가하면 레이아웃이 바뀌어요.
- **Tailwind 유틸리티는 기존 CSS보다 우선순위가 낮은 레이어에 있어요.** 새 클래스를 추가해도 기존 화면이 깨지지 않아요. 다만 기존 CSS가 이미 지정한 속성을 Tailwind 클래스로 덮어쓰려면 `!` 접두사(예: `!mt-4`)를 쓰거나 해당 CSS를 수정해야 해요.
- **디자인 토큰을 Tailwind 테마로 연결해 뒀어요** (`src/styles/tailwind.css`).
  - 색: `bg-brand`, `text-fg-secondary`, `border-border-subtle` …
  - 라운드: `rounded-xl` …
  - 그림자: `shadow-floating`
  - 글꼴: `font-sans`

기존 컴포넌트 CSS를 Tailwind 클래스로 점차 옮기고 싶다면, 섹션 단위로 바꾼 뒤 같은 방식(원본과 스크린샷 비교)으로 확인하는 걸 추천해요.

## 꼭 알아야 할 것

### 1. 도메인 설정
도메인은 `https://hyangnamujip.com`(www 없음)으로 정해져 있고, `src/lib/site.ts`에 기본값으로 들어 있어요. canonical, hreflang, Open Graph, sitemap 주소가 이 값으로 만들어져요. 호스팅에 `NEXT_PUBLIC_SITE_URL`을 넣으면 그 값이 우선해요. 언어별 주소는 끝에 슬래시가 없는 형태(`/en`)예요(`trailingSlash: false`).

### 2. 글꼴은 "페이지에 쓰인 글자만" 들어 있어요 (서브셋)
파일 크기를 줄이려고 일부 글꼴은 현재 문구에 쓰인 글자만 남겨 두었어요. **문구를 고쳐서 새 글자가 생기면 그 글자만 다른 글꼴로 보일 수 있어요.**

| 언어 | 글꼴 | 위치 | 서브셋 방식 |
|---|---|---|---|
| 한국어·영어 | Pretendard | `public/fonts/Pretendard-*.woff2` | 전체 글꼴 (서브셋 아님) |
| 일본어 | LINE Seed JP | `public/fonts/lsjp/` | 유니코드 구간별 조각(@fontsource 방식). 현재 문구에 필요한 조각만 포함 |
| 일본어 | Pretendard JP | `public/fonts/pjp/` | 페이지 글자만 |
| 대만 | LINE Seed TW | `public/fonts/lstw/` | 페이지 글자만 |
| 중국 | MiSans | `public/fonts/misans/` | 페이지 글자만 |

문구를 고친 뒤에는 원본 글꼴에서 다시 서브셋을 만들어 주세요. 예시(fonttools 필요: `pip install fonttools brotli`):

```bash
# 페이지에 쓰인 글자 목록 만들기 → 그 글자로 서브셋
python3 -c "import sys;print(''.join(sorted(set(open('src/locales/zh-tw/Body.tsx',encoding='utf-8').read()))))" > chars.txt
pyftsubset LINESeedTW_OTF_Rg.otf --text-file=chars.txt --flavor=woff2 --layout-features='*' \
  --output-file=public/fonts/lstw/LINESeedTW-Regular-sub.woff2
```

원본 글꼴:
- LINE Seed JP·TW: https://seed.line.me
- MiSans: 샤오미 공식 MiSans 배포 페이지 (상업적 사용 조건은 라이선스 원문 확인)
- Pretendard JP: https://github.com/orioncactus/pretendard

일본어 LINE Seed JP는 `@fontsource/line-seed-jp` 패키지의 조각 파일을 그대로 쓰면 서브셋 걱정 없이 쓸 수 있어요.

### 3. 약도 SVG
`public/assets/map_*.svg`는 글자를 텍스트로 쓰고, 필요한 글꼴을 SVG 안에 내장해 두었어요. 약도 문구를 바꾸려면 디자이너에게 새 SVG를 받아 같은 방식으로 글꼴을 내장하거나, 글자를 아웃라인(path)으로 바꿔서 받아 주세요.

### 4. 히어로 영상
React는 서버 렌더링 때 `<video muted>`의 `muted` 속성을 HTML에 출력하지 않아요. 그러면 iOS에서 자동재생이 막혀요. 그래서 히어로 영상과 '처음이세요?' 섹션의 굽는 장면 영상은 `dangerouslySetInnerHTML`로 넣었어요(히어로는 `Body.tsx` 상단 `HERO_VIDEO`). 일부러 이렇게 한 것이니 JSX로 바꾸지 말아 주세요.

- `Effects.tsx` 끝의 짧은 스크립트가 영상을 다시 음소거하고 재생을 시도해요. 자동재생이 막혀도 첫 터치·스크롤 때 다시 재생해요. 아이폰 '저전력 모드'에서는 어떤 사이트도 자동재생이 안 돼요. 이때는 재생 버튼 대신 첫 장면 사진만 보여요.
- PC에서 히어로 영상은 최대 1512px(맥북 14인치 기준)까지만 넓어지고, 더 넓은 화면에서는 양옆을 어두운 색 `#221F1E`로 채워요(영상과 경계는 직선, 흐림 효과 없음).
- 굽는 장면 영상: `grill_v1.mp4` (1050×1500, 세로 7:10). PC 최대 403×576px로 보여요.

| 파일 | 쓰는 화면 | 크기 | 용량 |
|---|---|---|---|
| `hero_sm_v4.mp4` | 모바일(767px 이하) | 1296×1620 세로형 | 3.4MB |
| `hero_v4.mp4` | 그 외 | 2880×1620 (16:9) | 7.7MB |

두 파일 모두 원본 4K 영상(3840×2160)에서 H.264, 24fps, 소리 없이, `faststart`로 뽑았어요.

- **모바일은 세로형이에요.** 모바일 첫 화면 영상 영역은 약 390×540의 세로 비율이에요. 가로 16:9 영상을 넣으면 양옆을 잘라내고 남은 부분을 약 1.5배 늘려서 흐릿해져요. 그래서 원본 가운데를 4:5로 잘라, 3배 해상도 화면(아이폰 등)에서도 늘리지 않도록 높이 1620px로 맞췄어요.
- **PC는 2880px 폭이에요.** 1440px 폭 화면의 2배 해상도(맥북 등)에서 늘리지 않는 크기예요.
- 영상을 바꾸거나 다시 압축할 때도 이 크기 아래로 줄이면 화질이 다시 떨어져요. 용량을 줄여야 하면 해상도보다 비트레이트(CRF)를 먼저 조정해 주세요.

### 5. 화면 효과 스크립트
`Effects.tsx`는 원본 페이지의 `<script>`를 그대로 `useEffect` 안으로 옮긴 거예요. DOM에 직접 클래스를 붙이는 방식이라, 해당 요소를 React 상태로 다시 그리게 바꾸면 효과가 풀릴 수 있어요. 컴포넌트로 나눌 때 함께 옮겨 주세요.

- `prefers-reduced-motion` 설정 사용자에게는 애니메이션 없이 바로 보여줘요.

### 6. 외부 링크
- 전화: `tel:+82516226727`
- 네이버 지도: `https://naver.me/xpr1zBIL`
- 구글 지도: 가게 공유 링크 `https://maps.app.goo.gl/tQ8NtBrm9z5Z7ij57` (주변 관광지 카드의 지도 링크는 장소 검색 링크 그대로예요)
- 중국판에는 구글 지도 버튼이 없어요(중국 본토에서 구글 차단).

## 검색 결과 문구 (title · description)

- 5개 언어의 `title`, `description`, `openGraph`, `twitter` 문구는 각 `page.tsx`의 `metadata`에 직접 적혀 있어요. 기준 문서는 `향나무집_검색결과_title_description.md`(2026-12-07 확정)예요.
- `title`(검색 결과)은 키워드가 먼저, `openGraph.title`·`twitter.title`(공유 미리보기)은 가게 이름이 먼저예요. 일부러 다르게 둔 거예요(2026-12-10 결정). `openGraph.siteName`은 언어별 가게 이름이에요.
- 이 문구는 디자인 원본 HTML에서 가져오면 안 돼요. 원본 HTML의 `<title>`은 작업용 이름("향나무집 랜딩페이지 (한국어판)" 등)으로 바뀌어 있을 수 있어요.
- `og:image`(공유 미리보기 사진)는 아직 정하지 않았어요. 정해지면 `openGraph.images`에 넣어 주세요.
- `og:url`과 canonical은 `src/lib/site.ts`의 `SITE_URL`(기본값 `https://hyangnamujip.com`)로 만들어져요.

## SEO · GEO · GA4 세팅 (2026-12-07)

자세한 내용과 배포 전후 할 일은 `개발자_전달사항.md`와 `향나무집_플랫폼할일_개발연동.md`(2장이 개발자 연동 목록)에 있어요. 코드 위치만 정리해요.

| 항목 | 위치 |
|---|---|
| 도메인, GA4 ID, 사이트 소유 확인 태그(네이버·구글·Bing), 지도 링크 | `src/lib/site.ts` |
| 파비콘 (`favicon.ico`, `icon.svg`, `apple-touch-icon.png`) | `public/`, 선언은 `src/lib/site.ts`의 `sharedMetadata` |
| robots.txt (검색·AI 검색 봇 허용) | `src/app/robots.ts` |
| sitemap.xml (5개 언어 + hreflang) | `src/app/sitemap.ts` |
| GA4 스크립트와 클릭 이벤트 5개 | `src/components/Analytics.tsx` (각 언어 `layout.tsx`에서 불러와요) |
| 구조화 데이터 (Restaurant, FAQPage) | `src/locales/<언어>/jsonld.ts` |

- **FAQPage 구조화 데이터는 화면의 질문과 똑같아야 해요.** 각 언어의 '처음이세요?(부위 소개)' 섹션과 '자주 묻는 질문' 섹션 내용을 그대로 옮겼어요. 화면 문구를 고치면 `jsonld.ts`도 같이 고쳐 주세요.
- 언어별 root layout이 5개라서 metadata 공통값은 `sharedMetadata` 하나로 묶어 각 layout이 가져다 써요.
