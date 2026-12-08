import { SITE_URL } from '@/lib/site';

// Structured data. FAQPage mirrors the questions visible on the page
// (guide section + FAQ section). If you edit those on screen, edit here too.
export const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${SITE_URL}/#restaurant`,
    "name": "ヒャンナムチプ",
    "url": `${SITE_URL}/ja`,
    "alternateName": [
      "향나무집",
      "Hyangnamujip",
      "부산 남천동 향나무집",
      "Hyangnamujip Busan"
    ],
    "description": "釜山・南川洞の牛ホルモン焼き(ヤンコプチャン)専門店。1982年創業。特上ミノ・ミノ・牛大腸・牛小腸をスタッフが炭火で焼き上げます。日本語メニューあり。",
    "servesCuisine": [
      "韓国料理",
      "ホルモン焼き",
      "ヤンコプチャン",
      "コプチャン"
    ],
    "foundingDate": "1982",
    "telephone": "+82-51-622-6727",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "南川洞路9番ギル 27",
      "addressLocality": "水営区",
      "addressRegion": "釜山広域市",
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
    "award": "ブルーリボン・サーベイ掲載(2018年〜)",
    "acceptsReservations": "True",
    "paymentAccepted": "現金, クレジットカード",
    "priceRange": "₩₩",
    "sameAs": [
      "https://naver.me/xpr1zBIL",
      "https://maps.app.goo.gl/tQ8NtBrm9z5Z7ij57"
    ],
    "hasMenu": {
      "@type": "Menu",
      "inLanguage": "ja",
      "hasMenuSection": [
        {
          "@type": "MenuSection",
          "name": "焼肉メニュー(1人前180g)",
          "hasMenuItem": [
            {
              "@type": "MenuItem",
              "name": "特上ミノ(トゥギャン/특양)",
              "description": "牛の第一胃のいちばん厚い部分。一番人気",
              "offers": {
                "@type": "Offer",
                "price": "29000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "ミノ(ヤン/양)",
              "description": "牛の第一胃。シャキシャキとした歯ごたえ",
              "offers": {
                "@type": "Offer",
                "price": "25000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "牛大腸(シマチョウ・テッチャン/대창)",
              "description": "牛の大腸。香ばしさが濃い部位",
              "offers": {
                "@type": "Offer",
                "price": "25000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "牛小腸(コプチャン/곱창)",
              "description": "牛の小腸。噛むほどに旨みが広がる",
              "offers": {
                "@type": "Offer",
                "price": "25000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "ミノ・テッチャン盛り合わせ",
              "offers": {
                "@type": "Offer",
                "price": "25000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "ミノ・テッチャン・コプチャン盛り合わせ",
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
          "name": "お食事",
          "hasMenuItem": [
            {
              "@type": "MenuItem",
              "name": "ライス + 味噌チゲ",
              "offers": {
                "@type": "Offer",
                "price": "3000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "ミノチャーハン + 味噌チゲ",
              "offers": {
                "@type": "Offer",
                "price": "6000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "韓国風もつ鍋(中)",
              "offers": {
                "@type": "Offer",
                "price": "30000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "韓国風もつ鍋(大)",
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
        "name": "ヤンコプチャンとは?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "ヤンコプチャンとは、牛の胃(ヤン)と小腸(コプチャン)などのホルモンを炭火で焼く、釜山の名物料理です。日本のホルモン焼きに近い料理です。"
        }
      },
      {
        "@type": "Question",
        "name": "一人でも入れますか?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "はい。おひとり様は焼肉2人前からご注文いただけます。"
        }
      },
      {
        "@type": "Question",
        "name": "日本語メニューはありますか?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "はい、あります。"
        }
      },
      {
        "@type": "Question",
        "name": "日本のクレジットカードは使えますか?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "はい、使えます。"
        }
      },
      {
        "@type": "Question",
        "name": "服ににおいはつきますか?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "エプロンと消臭スプレーをご用意しています。"
        }
      },
      {
        "@type": "Question",
        "name": "予約は必要ですか?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "平日はほとんど待ちません。14〜15時、17〜18時が比較的空いています。"
        }
      },
      {
        "@type": "Question",
        "name": "辛いものが苦手でも大丈夫?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "特上ミノの塩焼きや、やさしい味のケランチム(韓国風茶碗蒸し)があります。"
        }
      },
      {
        "@type": "Question",
        "name": "営業時間・定休日は?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "12:00〜22:00(L.O. 21:00)、休憩なし。第2・第4日曜、旧正月・秋夕・1月1日休み。"
        }
      }
    ]
  }
];
