import type { Db } from "./store";
import { DEFAULT_THEME } from "./theme";

// ZiHaD — PPC & Conversion Tracking Specialist content.
// Placeholder contact/profile links are editable in the admin panel.
export const seedDb: Db = {
  "profile": {
    "name": "ZiHaD",
    "title": "Google Ads & Tracking Specialist",
    "email": "hello@example.com",
    "phone": "",
    "location": "Bangladesh",
    "photo": "",
    "resumeUrl": "",
    "bio": "I'm ZiHaD, a PPC and conversion tracking specialist based in Bangladesh. I help businesses build reliable Google Ads, Google Tag Manager, GA4 and server-side tracking systems so they can see what is really converting and make better marketing decisions.",
    "objective": "Available for remote work worldwide. I reply personally within one business day.",
    "available": true
  },
  "hero": {
    "badge": "PPC & Conversion Tracking Specialist",
    "typedLines": [
      "Google Ads Tracking",
      "Google Tag Manager",
      "GA4 Analytics",
      "Server-Side Tracking"
    ],
    "tagline": "I help businesses build reliable Google Ads, GTM, GA4 and server-side tracking systems so they can understand what is actually converting and make better marketing decisions."
  },
  "about": {
    "heading": "About Me",
    "text": "I'm ZiHaD. I work where advertising meets data. My job is to make sure businesses can see what happens after someone clicks an ad. I set up Google Tag Manager, GA4, Google Ads conversion tracking, Meta Conversion API and server-side tracking, so the numbers in your ad accounts reflect what really happened on your site. I also teach tracking and share practical tutorials on YouTube.",
    "focusAreas": [
      "Google Tag Manager",
      "GA4 Analytics",
      "Google Ads Tracking",
      "Meta Conversion API",
      "Server-Side Tracking",
      "Ecommerce Tracking",
      "Enhanced Conversions",
      "Shopify",
      "WooCommerce",
      "Consent Mode",
      "dataLayer"
    ],
    "stats": [
      {
        "id": "s1",
        "label": "Services Offered",
        "value": 6,
        "suffix": ""
      },
      {
        "id": "s2",
        "label": "Core Tools",
        "value": 10,
        "suffix": ""
      },
      {
        "id": "s3",
        "label": "Process Steps",
        "value": 5,
        "suffix": ""
      },
      {
        "id": "s4",
        "label": "Platforms Connected",
        "value": 4,
        "suffix": ""
      }
    ]
  },
  "services": [
    {
      "id": "svc1",
      "icon": "target",
      "title": "Google Ads Conversion Tracking",
      "visible": true,
      "sortOrder": 1,
      "description": "Track purchases, leads, calls and form submissions accurately, so Smart Bidding learns from real customers instead of guesses. Included: purchase and lead conversions, call and form tracking, Enhanced Conversions, offline conversion import, and consent-aware setup."
    },
    {
      "id": "svc2",
      "icon": "tag",
      "title": "Google Tag Manager",
      "visible": true,
      "sortOrder": 2,
      "description": "A clean, well-organised GTM container that your whole team can understand and maintain. Included: container setup, dataLayer planning, triggers and variables, clear naming conventions, and handover documentation."
    },
    {
      "id": "svc3",
      "icon": "chart",
      "title": "Google Analytics 4",
      "visible": true,
      "sortOrder": 3,
      "description": "GA4 configured around the actions that matter to your business, not just pageviews. Included: key events, custom dimensions, cross-domain measurement, and reports you can actually read."
    },
    {
      "id": "svc4",
      "icon": "server",
      "title": "Server-Side Tracking",
      "visible": true,
      "sortOrder": 4,
      "description": "More durable, privacy-aware measurement that survives browser restrictions and ad blockers. Included: GTM server container on a first-party subdomain, event forwarding to GA4, Google Ads and Meta, and deduplication."
    },
    {
      "id": "svc5",
      "icon": "share",
      "title": "Meta Conversion API",
      "visible": true,
      "sortOrder": 5,
      "description": "Send reliable server events to Meta alongside the Pixel, with proper matching. Included: Pixel plus CAPI setup, deduplication with event IDs, improved event matching, and domain verification."
    },
    {
      "id": "svc6",
      "icon": "cart",
      "title": "Ecommerce Tracking",
      "visible": true,
      "sortOrder": 6,
      "description": "Full funnel ecommerce measurement for Shopify and WooCommerce stores. Included: view_item, add_to_cart, begin_checkout and purchase events with correct values, currency and item data."
    }
  ],
  "skills": [
    {
      "id": "sk1",
      "name": "Google Tag Manager",
      "visible": true,
      "category": "Tracking",
      "sortOrder": 1,
      "percentage": 95
    },
    {
      "id": "sk2",
      "name": "GA4 Analytics",
      "visible": true,
      "category": "Analytics",
      "sortOrder": 2,
      "percentage": 93
    },
    {
      "id": "sk3",
      "name": "Google Ads Tracking",
      "visible": true,
      "category": "Advertising",
      "sortOrder": 3,
      "percentage": 94
    },
    {
      "id": "sk4",
      "name": "Meta Conversion API",
      "visible": true,
      "category": "Advertising",
      "sortOrder": 4,
      "percentage": 90
    },
    {
      "id": "sk5",
      "name": "Server-Side Tracking",
      "visible": true,
      "category": "Tracking",
      "sortOrder": 5,
      "percentage": 89
    },
    {
      "id": "sk6",
      "name": "Ecommerce Tracking",
      "visible": true,
      "category": "Ecommerce",
      "sortOrder": 6,
      "percentage": 92
    },
    {
      "id": "sk7",
      "name": "Enhanced Conversions",
      "visible": true,
      "category": "Advertising",
      "sortOrder": 7,
      "percentage": 90
    },
    {
      "id": "sk8",
      "name": "Shopify",
      "visible": true,
      "category": "Platforms",
      "sortOrder": 8,
      "percentage": 88
    },
    {
      "id": "sk9",
      "name": "WooCommerce",
      "visible": true,
      "category": "Platforms",
      "sortOrder": 9,
      "percentage": 87
    },
    {
      "id": "sk10",
      "name": "Consent Mode",
      "visible": true,
      "category": "Privacy",
      "sortOrder": 10,
      "percentage": 85
    }
  ],
  "experiences": [],
  "education": [],
  "projects": [
    {
      "id": "prj1",
      "image": "",
      "title": "Ecommerce Tracking Setup",
      "liveUrl": "",
      "category": "Ecommerce brand, UK",
      "featured": true,
      "githubUrl": "",
      "published": true,
      "sortOrder": 1,
      "description": "GA4 ecommerce events, Google Ads purchase conversions and Meta events set up through GTM, so every order reaches each platform with the right value.",
      "technologies": [
        "GA4",
        "GTM",
        "Google Ads",
        "Meta CAPI"
      ]
    },
    {
      "id": "prj2",
      "image": "",
      "title": "Conversion Tracking Implementation",
      "liveUrl": "",
      "category": "Online education platform, Australia",
      "featured": true,
      "githubUrl": "",
      "published": true,
      "sortOrder": 2,
      "description": "GTM and GA4 tracking for course purchases on a learning management site, so enrolments and revenue show up correctly in analytics and ad reporting.",
      "technologies": [
        "GTM",
        "GA4",
        "LMS"
      ]
    },
    {
      "id": "prj3",
      "image": "",
      "title": "Server-Side Tracking Setup",
      "liveUrl": "",
      "category": "Ecommerce brand, UK",
      "featured": true,
      "githubUrl": "",
      "published": true,
      "sortOrder": 3,
      "description": "A GTM server container on a first-party subdomain forwarding events to GA4, Google Ads and Meta for more durable, privacy-aware measurement.",
      "technologies": [
        "GTM Server",
        "GA4",
        "Meta CAPI"
      ]
    },
    {
      "id": "prj4",
      "image": "",
      "title": "Lead Generation Tracking",
      "liveUrl": "",
      "category": "Local service business, USA",
      "featured": false,
      "githubUrl": "",
      "published": true,
      "sortOrder": 4,
      "description": "Call tracking and form submission conversions for Google Ads, so the business can see which campaigns produce real enquiries.",
      "technologies": [
        "Google Ads",
        "GTM",
        "Call Tracking"
      ]
    },
    {
      "id": "prj5",
      "image": "",
      "title": "Meta Conversion API Setup",
      "liveUrl": "",
      "category": "Ecommerce brand, Canada",
      "featured": false,
      "githubUrl": "",
      "published": true,
      "sortOrder": 5,
      "description": "Pixel and Conversion API running together with event deduplication, so Meta receives complete purchase data from the Shopify store.",
      "technologies": [
        "Meta CAPI",
        "GTM Server",
        "Shopify"
      ]
    },
    {
      "id": "prj6",
      "image": "",
      "title": "GA4 Analytics Implementation",
      "liveUrl": "",
      "category": "SaaS company, Germany",
      "featured": false,
      "githubUrl": "",
      "published": true,
      "sortOrder": 6,
      "description": "GA4 key events and cross-domain measurement across marketing site and app, giving one clear view of sign-ups and trials.",
      "technologies": [
        "GA4",
        "GTM",
        "Cross-domain"
      ]
    }
  ],
  "certifications": [],
  "testimonials": [],
  "whyHire": [
    {
      "id": "w1",
      "icon": "briefcase",
      "title": "Freelancer on Fiverr and Upwork",
      "sortOrder": 1,
      "description": "Available for tracking projects and audits through freelance platforms."
    },
    {
      "id": "w2",
      "icon": "graduation",
      "title": "Instructor",
      "sortOrder": 2,
      "description": "Teaching Google Ads and conversion tracking to marketers and business owners."
    },
    {
      "id": "w3",
      "icon": "play",
      "title": "Tracking tutorials on YouTube",
      "sortOrder": 3,
      "description": "Practical, step-by-step tutorials on GTM, GA4 and conversion tracking."
    },
    {
      "id": "w4",
      "icon": "globe",
      "title": "Based in Bangladesh",
      "sortOrder": 4,
      "description": "Working remotely with clients worldwide."
    }
  ],
  "socialLinks": [
    {
      "id": "soc1",
      "url": "https://www.fiverr.com",
      "icon": "fiverr",
      "visible": true,
      "platform": "Fiverr",
      "sortOrder": 1
    },
    {
      "id": "soc2",
      "url": "https://www.upwork.com",
      "icon": "upwork",
      "visible": true,
      "platform": "Upwork",
      "sortOrder": 2
    },
    {
      "id": "soc3",
      "url": "https://www.youtube.com",
      "icon": "youtube",
      "visible": true,
      "platform": "YouTube",
      "sortOrder": 3
    },
    {
      "id": "soc4",
      "url": "https://www.linkedin.com",
      "icon": "linkedin",
      "visible": true,
      "platform": "LinkedIn",
      "sortOrder": 4
    },
    {
      "id": "soc5",
      "url": "https://www.facebook.com",
      "icon": "facebook",
      "visible": true,
      "platform": "Facebook",
      "sortOrder": 5
    }
  ],
  "navItems": [
    {
      "id": "n1",
      "href": "#home",
      "label": "Home",
      "visible": true,
      "sortOrder": 1
    },
    {
      "id": "n2",
      "href": "#about",
      "label": "About",
      "visible": true,
      "sortOrder": 2
    },
    {
      "id": "n3",
      "href": "#services",
      "label": "Services",
      "visible": true,
      "sortOrder": 3
    },
    {
      "id": "n4",
      "href": "#work",
      "label": "Work",
      "visible": true,
      "sortOrder": 4
    },
    {
      "id": "n5",
      "href": "#process",
      "label": "Process",
      "visible": true,
      "sortOrder": 5
    },
    {
      "id": "n6",
      "href": "#contact",
      "label": "Contact",
      "visible": true,
      "sortOrder": 6
    }
  ],
  "settings": {
    "siteName": "ZiHaD",
    "seoTitle": "ZiHaD – Google Ads & Tracking Specialist",
    "seoDescription": "ZiHaD helps businesses build reliable Google Ads, Google Tag Manager, GA4, Meta Conversion API and server-side tracking systems so they can see what is really converting.",
    "ogImage": "",
    "primaryColor": "#C6F21E",
    "secondaryColor": "#6D28D9",
    "accentColor": "#C6F21E",
    "footerText": "© 2026 ZiHaD. All rights reserved.",
    "mapEmbed": ""
  },
  "media": [],
  "theme": DEFAULT_THEME,
  "messages": [],
  "logs": [],
  "admin": null,
  "sessions": []
};
