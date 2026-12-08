import { SITE_URL } from '@/lib/site';

// Structured data. FAQPage mirrors the questions visible on the page
// (guide section + FAQ section). If you edit those on screen, edit here too.
export const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${SITE_URL}/#restaurant`,
    "name": "香木家烤肠",
    "url": `${SITE_URL}/zh-cn`,
    "alternateName": [
      "香木家",
      "향나무집",
      "Hyangnamujip",
      "부산 남천동 향나무집",
      "Hyangnamujip Busan"
    ],
    "description": "釜山南川洞的韩式烤牛肠（양곱창）专门店，1982年创立。特级牛肚、牛肚、牛大肠、牛小肠以炭火烧烤，店员全程代烤。有中文菜单与会说中文的店员。",
    "servesCuisine": [
      "韩国料理",
      "韩式烤牛肠",
      "烤牛肠",
      "양곱창"
    ],
    "foundingDate": "1982",
    "telephone": "+82-51-622-6727",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "南川洞路9号街 27",
      "addressLocality": "水营区",
      "addressRegion": "釜山广域市",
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
    "award": "蓝丝带（Blue Ribbon Survey）2018年起入选",
    "acceptsReservations": "True",
    "paymentAccepted": "现金，信用卡",
    "priceRange": "₩₩",
    "sameAs": [
      "https://naver.me/xpr1zBIL",
      "https://maps.app.goo.gl/tQ8NtBrm9z5Z7ij57"
    ],
    "hasMenu": {
      "@type": "Menu",
      "inLanguage": "zh-Hant",
      "hasMenuSection": [
        {
          "@type": "MenuSection",
          "name": "炭火烤肉（每份180g）",
          "hasMenuItem": [
            {
              "@type": "MenuItem",
              "name": "特级牛肚（특양）",
              "description": "牛肚最厚实的部位，最受欢迎",
              "offers": {
                "@type": "Offer",
                "price": "29000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "牛肚（양）",
              "description": "口感脆嫩有嚼劲",
              "offers": {
                "@type": "Offer",
                "price": "25000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "牛大肠（대창）",
              "description": "香气浓郁的部位",
              "offers": {
                "@type": "Offer",
                "price": "25000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "牛小肠（곱창）",
              "description": "越嚼越香，内里浓郁、带一点微苦",
              "offers": {
                "@type": "Offer",
                "price": "25000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "牛肚 + 牛大肠拼盘",
              "offers": {
                "@type": "Offer",
                "price": "25000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "牛肚 + 牛大肠 + 牛小肠拼盘",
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
          "name": "主食",
          "hasMenuItem": [
            {
              "@type": "MenuItem",
              "name": "米饭 + 韩式大酱汤",
              "offers": {
                "@type": "Offer",
                "price": "3000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "牛肚炒饭 + 韩式大酱汤",
              "offers": {
                "@type": "Offer",
                "price": "6000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "牛肠火锅（곱창전골）中",
              "offers": {
                "@type": "Offer",
                "price": "30000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "牛肠火锅（곱창전골）大",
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
        "name": "양곱창（韩式烤牛肠）是什么？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "양곱창是用炭火烧烤牛的胃（양，牛肚）与小肠（곱창）等内脏的韩式烤牛肠，也是釜山的代表美食之一。第一次吃也不用担心，店员会帮你烤到刚刚好。"
        }
      },
      {
        "@type": "Question",
        "name": "一个人可以去吗？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "可以。一个人来的话，烧烤2份起就可以点。"
        }
      },
      {
        "@type": "Question",
        "name": "有中文菜单吗？有会说中文的店员吗？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "有中文菜单，也有会说中文的店员。"
        }
      },
      {
        "@type": "Question",
        "name": "可以刷卡吗？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "可以，也接受海外发行的信用卡（包括中国发行的卡）。"
        }
      },
      {
        "@type": "Question",
        "name": "不吃牛肉的人可以吃什么？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "韩式大酱汤和米饭不含牛肉。烧烤、牛肚炒饭和牛肠火锅都是牛肉。"
        }
      },
      {
        "@type": "Question",
        "name": "带小孩或长辈方便吗？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "有儿童椅，婴儿车和行李箱可以寄放。全为桌椅座位，也有5人、12人、20人以上的包间。不吃辣的小朋友可以吃韩式蒸蛋。"
        }
      },
      {
        "@type": "Question",
        "name": "衣服会沾到味道吗？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "店里有提供围裙和除味喷雾。"
        }
      },
      {
        "@type": "Question",
        "name": "需要预订吗？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "平日几乎不用排队，周末可能要等。14〜15点、17〜18点比较空。包间和团体建议事先透过电话或 NAVER 预约。"
        }
      },
      {
        "@type": "Question",
        "name": "营业时间和休息日？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "12:00〜22:00（最后点单21:00），没有休息时间。每月第2、第4个周日，以及春节、中秋节当天和1月1日休息。"
        }
      },
      {
        "@type": "Question",
        "name": "可以打包吗？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "在店内用餐的客人，可以打包牛肚炒饭和牛肠火锅。不提供外卖。"
        }
      }
    ]
  }
];
