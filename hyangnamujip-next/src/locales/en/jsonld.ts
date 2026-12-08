import { SITE_URL } from '@/lib/site';

// Structured data. FAQPage mirrors the questions visible on the page
// (guide section + FAQ section). If you edit those on screen, edit here too.
export const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${SITE_URL}/#restaurant`,
    "name": "Hyangnamujip",
    "url": `${SITE_URL}/en`,
    "alternateName": [
      "향나무집",
      "Hyangnamu-jip",
      "부산 남천동 향나무집",
      "Hyangnamujip Busan"
    ],
    "description": "Yanggopchang restaurant in Namcheon-dong, Busan. Charcoal-grilled beef tripe and intestines, cooked by staff at the table. Open since 1982.",
    "servesCuisine": [
      "Korean",
      "Korean barbecue",
      "Yanggopchang",
      "Gopchang"
    ],
    "foundingDate": "1982",
    "telephone": "+82-51-622-6727",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "27 Namcheondong-ro 9beon-gil",
      "addressLocality": "Suyeong-gu",
      "addressRegion": "Busan",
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
    "award": "Listed in the Blue Ribbon Survey since 2018",
    "acceptsReservations": "True",
    "paymentAccepted": "Cash, Credit Card",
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
          "name": "BBQ Meats (180 g per serving)",
          "hasMenuItem": [
            {
              "@type": "MenuItem",
              "name": "Premium Beef Tripe (teukyang)",
              "offers": {
                "@type": "Offer",
                "price": "29000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "Beef Tripe (yang)",
              "offers": {
                "@type": "Offer",
                "price": "25000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "Beef Large Intestine (daechang)",
              "offers": {
                "@type": "Offer",
                "price": "25000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "Beef Small Intestine (gopchang)",
              "offers": {
                "@type": "Offer",
                "price": "25000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "Beef Tripe & Large Intestine (combo)",
              "offers": {
                "@type": "Offer",
                "price": "25000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "Beef Tripe & Intestine (combo)",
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
          "name": "Rice & Meals",
          "hasMenuItem": [
            {
              "@type": "MenuItem",
              "name": "Rice + Soybean Paste Stew",
              "offers": {
                "@type": "Offer",
                "price": "3000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "Beef Tripe Fried Rice + Soybean Paste Stew",
              "offers": {
                "@type": "Offer",
                "price": "6000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "Beef Intestine Hot Pot (M)",
              "offers": {
                "@type": "Offer",
                "price": "30000",
                "priceCurrency": "KRW"
              }
            },
            {
              "@type": "MenuItem",
              "name": "Beef Intestine Hot Pot (L)",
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
        "name": "What is yanggopchang?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yanggopchang is Korean barbecue made with beef tripe and intestines instead of steak cuts. It is one of Busan's signature foods, and Hyangnamujip has grilled it in Namcheon-dong since 1982."
        }
      },
      {
        "@type": "Question",
        "name": "Is \"yang\" lamb?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. \"Yang\" means beef tripe, the first stomach of the cow. \"Gopchang\" is the small intestine and \"daechang\" is the large intestine. Everything on our grill menu is beef."
        }
      },
      {
        "@type": "Question",
        "name": "How is it cooked and eaten?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The cuts are marinated, then grilled over charcoal until the outside chars. Our staff grill for you and tell you when each piece is ready. Eat it with the dipping sauces and side dishes, then finish with fried rice or stew."
        }
      },
      {
        "@type": "Question",
        "name": "What does it taste like?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The appeal is texture. Tripe is lean and clean-tasting with a crisp bite. The intestines are richer and softer, closer to a fatty cut of beef."
        }
      },
      {
        "@type": "Question",
        "name": "What should I order first?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Order Premium Beef Tripe (teukyang). It is the leanest, mildest cut, and the one most people like right away."
        }
      },
      {
        "@type": "Question",
        "name": "Does it smell or taste strong?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our cuts are cleaned and marinated in-house and grilled over charcoal. If you are unsure, start with Premium Beef Tripe, the mildest cut."
        }
      },
      {
        "@type": "Question",
        "name": "Can I come alone?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Solo diners can order from 2 grill servings."
        }
      },
      {
        "@type": "Question",
        "name": "Do you accept foreign credit cards?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We accept credit cards, including cards issued overseas."
        }
      },
      {
        "@type": "Question",
        "name": "Can I bring my suitcase or stroller?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Bring them inside and we will keep them while you eat."
        }
      },
      {
        "@type": "Question",
        "name": "I don't eat beef. Can I join my group?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. The Soybean Paste Stew and rice contain no beef. All grill items, the Beef Tripe Fried Rice and the Beef Intestine Hot Pot are beef."
        }
      },
      {
        "@type": "Question",
        "name": "Is it good for kids?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We have high chairs, and we serve steamed egg for children and guests who avoid spicy food."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need a reservation?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Walk-ins are welcome. Weekdays rarely have a wait. Weekends can. The quietest times are 2 to 3 pm and 5 to 6 pm. For groups and private rooms, reserve ahead."
        }
      },
      {
        "@type": "Question",
        "name": "What is the difference between gopchang and daechang?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Gopchang (Beef Small Intestine) is chewier, with a bold, slightly bitter filling. Daechang (Beef Large Intestine) is softer and richer."
        }
      },
      {
        "@type": "Question",
        "name": "Can I take food away?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Guests who dine in can take away Beef Tripe Fried Rice and Beef Intestine Hot Pot. We do not deliver."
        }
      }
    ]
  }
];
