# 향나무집 검색 결과 문구 (title · description)

2026년 12월 7일 확정, 12월 10일 공유 미리보기 제목 추가. 화면에는 보이지 않고, 구글·네이버 검색 결과와 링크 공유 미리보기에 나오는 문구예요.

---

## 먼저 알아 둘 것: title이 덮어써지는 문제

- 작업용 랜딩페이지는 올릴 때마다 시스템이 **페이지 이름을 HTML의 `<title>`에 자동으로 덮어써요.** 그래서 한국어판은 "향나무집 랜딩페이지 (한국어판)", 영어판은 "향나무집 랜딩페이지 (영어판)"이 들어가 있어요.
- 12/6, 12/7 ZIP의 한국어·영어판에도 이 잘못된 title이 들어 있어요. 그대로 배포하면 구글 검색 결과에 작업용 이름이 그대로 나와요.

**해결 방법**
- **title과 description은 랜딩페이지 HTML에서 가져오지 말고, 개발자용 코드의 `page.tsx`에 직접 적어요.** 아래 표의 문구를 넣으면 돼요.
- 앞으로 랜딩페이지를 고쳐서 ZIP을 다시 만들 때도, `page.tsx`의 `metadata`는 **HTML에서 덮어쓰지 않도록** 해 주세요. 이 문서의 문구가 기준이에요.
- 일본어·대만·중국판은 지금 제대로 들어 있지만, 이번에 확정한 문구로 바뀌었으니 5개 언어 모두 새로 넣어요.

---

## 넣을 위치

| 언어 | 파일 |
|---|---|
| 한국어 `/` | `src/app/(ko)/page.tsx` |
| 영어 `/en` | `src/app/(en)/en/page.tsx` |
| 일본어 `/ja` | `src/app/(ja)/ja/page.tsx` |
| 대만 번체 `/zh-tw` | `src/app/(zh-tw)/zh-tw/page.tsx` |
| 중국 간체 `/zh-cn` | `src/app/(zh-cn)/zh-cn/page.tsx` |

각 파일의 `export const metadata`에서 아래처럼 넣어요.

| 항목 | 쓰는 곳 | 문구 |
|---|---|---|
| `title` | 구글·네이버 검색 결과, 브라우저 탭 | **검색 결과용 title** (키워드 먼저) |
| `openGraph.title`, `twitter.title` | 카카오톡·라인 등 링크 공유 미리보기 | **공유 미리보기용 title** (가게 이름 먼저) |
| `description`, `openGraph.description`, `twitter.description` | 검색 결과와 공유 미리보기 | 세 곳 모두 같은 description |
| `openGraph.siteName` | 공유 미리보기의 사이트 이름 | 각 언어의 가게 이름 |

**두 title을 나눈 이유 (12/10 결정)**
- 구글 검색 결과에는 제목 위에 사이트 이름(향나무집)이 따로 보여서, 검색 결과 제목은 '광안리 양곱창'처럼 찾는 단어를 앞에 둬요.
- 링크를 공유할 때는 가게 이름이 먼저 보이는 쪽이 깔끔하고 믿음이 가서, 공유 미리보기 제목은 가게 이름을 앞에 둬요.

---

## 1. 한국어 `/`

**검색 결과용 title**
```
부산 광안리·남천동 양곱창 | 향나무집
```

**공유 미리보기용 title** (openGraph · twitter)
```
향나무집 | 부산 광안리·남천동 양곱창
```

**사이트 이름** (openGraph.siteName): 향나무집

**description**
```
1982년 개업, 블루리본 서베이 수록. 특양·양·대창·곱창을 직원이 구워드려요. 5인·12인·20인 이상 룸, 남천역 도보 5분, 광안리해수욕장 도보 10분.
```

## 2. 영어 `/en`

**검색 결과용 title**
```
Busan Gopchang & Korean BBQ near Gwangalli | Hyangnamujip
```

**공유 미리보기용 title** (openGraph · twitter)
```
Hyangnamujip | Busan Gopchang & Korean BBQ near Gwangalli
```

**사이트 이름** (openGraph.siteName): Hyangnamujip

**description**
```
Charcoal-grilled beef tripe and gopchang since 1982, cooked at your table by our staff. English menu, private rooms. 10 min walk to Gwangalli Beach.
```

## 3. 일본어 `/ja`

**검색 결과용 title**
```
釜山のホルモン焼き・ヤンコプチャン｜ヒャンナムチプ
```

**공유 미리보기용 title** (openGraph · twitter)
```
ヒャンナムチプ｜釜山のホルモン焼き・ヤンコプチャン
```

**사이트 이름** (openGraph.siteName): ヒャンナムチプ

**description**
```
1982年創業。ミノ・シマチョウ・マルチョウをスタッフが炭火で焼き上げる、清潔な焼肉店。西面・海雲台から地下鉄2号線で一本、南川駅から徒歩5分。日本語メニューあり。
```

## 4. 대만 번체 `/zh-tw`

**검색 결과용 title**
```
釜山廣安里美食・韓式烤腸｜香木家烤腸
```

**공유 미리보기용 title** (openGraph · twitter)
```
香木家烤腸｜釜山廣安里美食・韓式烤腸
```

**사이트 이름** (openGraph.siteName): 香木家烤腸

**description**
```
1982年創立，廣安里旁的韓式烤肉・烤牛腸老店。店員全程代烤，有中文菜單、會說中文的店員，5〜20人以上包廂。南川站步行5分鐘，廣安里海水浴場步行10分鐘。
```

## 5. 중국 간체 `/zh-cn`

**검색 결과용 title**
```
釜山广安里美食・韩式烤牛肠｜香木家烤肠
```

**공유 미리보기용 title** (openGraph · twitter)
```
香木家烤肠｜釜山广安里美食・韩式烤牛肠
```

**사이트 이름** (openGraph.siteName): 香木家烤肠

**description**
```
1982年创立，釜山广安里旁的韩式烤肉・烤牛肠老店。店员全程代烤，有中文菜单、会说中文的店员，5〜20人以上包间。南川站步行5分钟，广安里海水浴场步行10分钟。
```

---

## 넣을 때 주의할 점

- **코드 블록 안의 문구를 그대로 복사해 주세요.** `|`(한국어·영어)와 `｜`(일본어·중국어), `·`와 `・`는 언어마다 일부러 다르게 쓴 거예요.
- title에 "랜딩페이지", "(한국어판)" 같은 작업용 이름이 들어가면 안 돼요.
- **공유 미리보기 사진(`og:image`)**은 아직 정하지 않았어요. 사진 자리는 비워 두고 나중에 넣어요.

## 넣은 뒤 확인하는 법

1. `npm run build` 후 `npm start`로 띄워요.
2. 5개 언어 주소를 하나씩 열고, 브라우저 탭에 위 title이 보이는지 확인해요.
3. 페이지에서 오른쪽 클릭 → 페이지 소스 보기 → `<title>`에는 검색 결과용, `<meta property="og:title"`에는 공유 미리보기용 문구가 들어 있는지 확인해요.
