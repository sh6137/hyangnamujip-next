import { SITE_URL } from '@/lib/site';

// Structured data. FAQPage mirrors the questions visible on the page
// (guide section + FAQ section). If you edit those on screen, edit here too.
export const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${SITE_URL}/#restaurant`,
    "name": "香木家烤腸",
    "url": `${SITE_URL}/zh-tw`,
    "alternateName": [
      "香木家",
      "향나무집",
      "Hyangnamujip",
      "부산 남천동 향나무집",
      "Hyangnamujip Busan"
    ],
    "description": "釜山南川洞的韓式烤牛腸（양곱창）專門店，1982年創立。特級牛肚、牛肚、牛大腸、牛小腸以炭火燒烤，店員全程代烤。有中文菜單與會說中文的店員。",
    "servesCuisine": [
      "韓國料理",
      "韓式烤腸",
      "烤牛腸",
      "양곱창"
    ],
    "foundingDate": "1982",
    "telephone": "+82-51-622-6727",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "南川洞路9號街 27",
      "addressLocality": "水營區",
      "addressRegion": "釜山廣域市",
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
    "award": "藍絲帶（Blue Ribbon Survey）2018年起入選",
    "acceptsReservations": "True",
    "paymentAccepted": "現金，信用卡",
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
              "name": "特級牛肚（특양）",
              "description": "牛肚最厚實的部位，最受歡迎",
              "offers": {
                "@type": "Offer",
                "price": "29000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "牛肚（양）",
              "description": "口感脆嫩有嚼勁",
              "offers": {
                "@type": "Offer",
                "price": "25000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "牛大腸（대창）",
              "description": "香氣濃郁的部位",
              "offers": {
                "@type": "Offer",
                "price": "25000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "牛小腸（곱창）",
              "description": "越嚼越香，內裡濃郁、帶一點微苦",
              "offers": {
                "@type": "Offer",
                "price": "25000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "牛肚 + 牛大腸拼盤",
              "offers": {
                "@type": "Offer",
                "price": "25000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "牛肚 + 牛大腸 + 牛小腸拼盤",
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
          "name": "收尾餐點",
          "hasMenuItem": [
            {
              "@type": "MenuItem",
              "name": "米飯 + 韓式大醬湯",
              "offers": {
                "@type": "Offer",
                "price": "3000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "牛肚炒飯 + 韓式大醬湯",
              "offers": {
                "@type": "Offer",
                "price": "6000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "烤腸火鍋（곱창전골）中",
              "offers": {
                "@type": "Offer",
                "price": "30000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "烤腸火鍋（곱창전골）大",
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
        "name": "양곱창（韓式烤腸）是什麼？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "양곱창是用炭火燒烤牛的胃（양，牛肚）與小腸（곱창）等內臟的韓式烤腸，也是釜山的代表美食之一。在台灣吃過韓式烤腸的人，也可以來釜山吃吃看在地的原味。"
        }
      },
      {
        "@type": "Question",
        "name": "一個人可以去嗎？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "可以。一個人來的話，燒烤2份起就可以點。"
        }
      },
      {
        "@type": "Question",
        "name": "有中文菜單嗎？有會說中文的店員嗎？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "有中文菜單，也有會說中文的店員。"
        }
      },
      {
        "@type": "Question",
        "name": "可以刷卡嗎？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "可以，也接受海外發行的信用卡。"
        }
      },
      {
        "@type": "Question",
        "name": "不吃牛肉的人可以吃什麼？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "韓式大醬湯和米飯不含牛肉。燒烤、牛肚炒飯和烤腸火鍋都是牛肉。"
        }
      },
      {
        "@type": "Question",
        "name": "帶小孩或長輩方便嗎？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "有兒童椅，嬰兒車和行李箱可以寄放。全為桌椅座位，也有5人、12人、20人以上的包廂。不吃辣的小朋友可以吃韓式蒸蛋。"
        }
      },
      {
        "@type": "Question",
        "name": "衣服會沾到味道嗎？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "店裡有提供圍裙和除味噴霧。"
        }
      },
      {
        "@type": "Question",
        "name": "需要訂位嗎？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "平日幾乎不用排隊，週末可能要等。14〜15點、17〜18點比較空。包廂和團體建議事先透過電話或 NAVER 預約。"
        }
      },
      {
        "@type": "Question",
        "name": "營業時間和公休日？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "12:00〜22:00（最後點餐21:00），沒有休息時間。每月第2、第4個週日，以及農曆新年、中秋節當天和1月1日公休。"
        }
      },
      {
        "@type": "Question",
        "name": "可以外帶嗎？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "在店內用餐的客人，可以外帶牛肚炒飯和烤腸火鍋。不提供外送。"
        }
      }
    ]
  }
];
