import { SITE_URL } from '@/lib/site';

// Structured data. FAQPage mirrors the questions visible on the page
// (guide section + FAQ section). If you edit those on screen, edit here too.
export const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${SITE_URL}/#restaurant`,
    "name": "향나무집",
    "url": `${SITE_URL}`,
    "alternateName": [
      "Hyangnamujip",
      "ヒャンナムチプ",
      "香木家",
      "부산 남천동 향나무집",
      "Hyangnamujip Busan"
    ],
    "servesCuisine": [
      "양곱창",
      "한식"
    ],
    "foundingDate": "1982",
    "telephone": "+82-51-622-6727",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "남천동로9번길 27",
      "addressLocality": "수영구",
      "addressRegion": "부산광역시",
      "addressCountry": "KR"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "12:00",
        "closes": "22:00"
      }
    ],
    "award": "블루리본 서베이 수록 (2018년부터)",
    "acceptsReservations": "True",
    "priceRange": "₩₩",
    "sameAs": [
      "https://naver.me/xpr1zBIL",
      "https://maps.app.goo.gl/tQ8NtBrm9z5Z7ij57"
    ],
    "hasMenu": {
      "@type": "Menu",
      "hasMenuSection": [
        {
          "@type": "MenuSection",
          "name": "구이 (1인분 180g)",
          "hasMenuItem": [
            {
              "@type": "MenuItem",
              "name": "특양",
              "offers": {
                "@type": "Offer",
                "price": "29000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "양",
              "offers": {
                "@type": "Offer",
                "price": "25000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "대창",
              "offers": {
                "@type": "Offer",
                "price": "25000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "곱창",
              "offers": {
                "@type": "Offer",
                "price": "25000",
                "priceCurrency": "KRW"
              }
            }
          ]
        },
        {
          "@type": "MenuSection",
          "name": "식사",
          "hasMenuItem": [
            {
              "@type": "MenuItem",
              "name": "된장찌개 + 밥",
              "offers": {
                "@type": "Offer",
                "price": "3000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "된장찌개 + 양 볶음밥",
              "offers": {
                "@type": "Offer",
                "price": "6000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "곱창전골 (중)",
              "offers": {
                "@type": "Offer",
                "price": "30000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "곱창전골 (대)",
              "offers": {
                "@type": "Offer",
                "price": "43000",
                "priceCurrency": "KRW"
              }
            }
          ]
        }
      ]
    },
    "image": [
      `${SITE_URL}/assets/interior_hall.jpg`,
      `${SITE_URL}/assets/menu_teukyang_v2.jpg`
    ],
    "hasMap": "https://maps.app.goo.gl/tQ8NtBrm9z5Z7ij57"
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "주차할 수 있나요?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "가게 앞 자리가 비어 있으면 주차하실 수 있어요. 가게 인근 대림주차장과 남천 민영 주차장에 주차하시면 주차비 일부를 지원해 드려요."
        }
      },
      {
        "@type": "Question",
        "name": "혼자 가도 되나요?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "네, 혼자 오셔도 돼요. 혼자 오시면 구이는 2인분부터 주문하실 수 있어요."
        }
      },
      {
        "@type": "Question",
        "name": "단체 회식이나 룸 예약이 되나요?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "네, 가능해요. 5인, 12인, 20인 이상 룸이 있어 인원에 맞춰 고르실 수 있어요."
        }
      },
      {
        "@type": "Question",
        "name": "아이와 함께 가도 되나요?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "네, 아기 의자가 있어요. 말씀해 주시면 된장찌개를 맵지 않게 끓여 아이 식사로 준비해 드려요."
        }
      },
      {
        "@type": "Question",
        "name": "옷에 냄새가 배지 않을까요?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "나가실 때 뿌리실 수 있도록 탈취제와 얼룩 제거제를 준비해 두었어요."
        }
      },
      {
        "@type": "Question",
        "name": "광안리에서 향나무집까지 얼마나 걸리나요?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "광안리해수욕장에서 걸어서 10분 정도예요. 지하철은 2호선 남천역 1번 출구에서 도보 5분이에요."
        }
      },
      {
        "@type": "Question",
        "name": "향나무집 영업시간과 휴무일은 언제인가요?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "매일 낮 12시부터 밤 10시까지 영업하고(주문 마감 밤 9시), 브레이크타임은 없어요. 매월 둘째·넷째 일요일에 쉬고, 공휴일에 따라 바뀔 수 있어요."
        }
      }
    ]
  }
];
