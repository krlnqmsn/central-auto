import type { Metadata } from "next";
import { CONTACT, FAQ_GROUPS, MAP_CONFIG, SOCIAL } from "./data";

/**
 * Public site URL. Set NEXT_PUBLIC_SITE_URL in production (no trailing slash),
 * e.g. https://centralautocarrental.com — it drives canonical, Open Graph and
 * sitemap.xml URLs.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

export const SITE_NAME = "Central Auto Car Rental";

const DESCRIPTION =
  "Rent a car in Malolos, Bulacan with Central Auto Car Rental. Brand-new sedans, SUVs, MPVs and pickups for self-drive or with a driver, with daily, weekly and monthly rates. Serving Malolos, Calumpit, Plaridel, Guiguinto, Pulilan, Bulakan and nearby Bulacan towns.";

const OG_IMAGE = "/centralAuto/heroimg.jpg";

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Car Rental in Malolos, Bulacan | Central Auto Car Rental",
    template: "%s | Central Auto Car Rental",
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "car rental Malolos",
    "car rental Bulacan",
    "rent a car Malolos",
    "car hire Bulacan",
    "Malolos car rental",
    "self drive car rental Bulacan",
    "SUV rental Bulacan",
    "van rental Malolos",
    "pickup rental Bulacan",
    "car rental Calumpit",
    "car rental Plaridel",
    "car rental Guiguinto",
    "car rental Pulilan",
    "car rental Bulakan",
    "Central Auto Car Rental",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Car rental",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: "/",
    siteName: SITE_NAME,
    title: "Car Rental in Malolos, Bulacan | Central Auto Car Rental",
    description: DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1170,
        height: 1560,
        alt: "Central Auto Car Rental unit ready for pickup in Malolos, Bulacan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Car Rental in Malolos, Bulacan | Central Auto Car Rental",
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/centralAuto/logo.jpg",
    apple: "/centralAuto/logo.jpg",
  },
};

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AutoRental",
      "@id": `${SITE_URL}/#business`,
      name: SITE_NAME,
      alternateName: "Central Auto",
      url: SITE_URL,
      description: DESCRIPTION,
      image: [`${SITE_URL}${OG_IMAGE}`, `${SITE_URL}/centralAuto/logo.jpg`],
      logo: `${SITE_URL}/centralAuto/logo.jpg`,
      telephone: CONTACT.tel,
      email: CONTACT.email,
      priceRange: "\u20B1\u20B1",
      currenciesAccepted: "PHP",
      paymentAccepted: "Cash, GCash, Maya, Bank Transfer",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Blk 30 Lot 7 Ph7A, Grand Royale Subdivision Rd",
        addressLocality: "Malolos",
        addressRegion: "Bulacan",
        postalCode: "3000",
        addressCountry: "PH",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: MAP_CONFIG.lat,
        longitude: MAP_CONFIG.lng,
      },
      hasMap: `https://www.google.com/maps/search/?api=1&query=${MAP_CONFIG.lat},${MAP_CONFIG.lng}`,
      areaServed: [
        { "@type": "City", name: "Malolos" },
        { "@type": "City", name: "Calumpit" },
        { "@type": "City", name: "Plaridel" },
        { "@type": "City", name: "Guiguinto" },
        { "@type": "City", name: "Pulilan" },
        { "@type": "City", name: "Bulakan" },
        { "@type": "AdministrativeArea", name: "Bulacan" },
        { "@type": "AdministrativeArea", name: "Central Luzon" },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "08:00",
          closes: "20:00",
        },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: CONTACT.tel,
        contactType: "reservations",
        areaServed: "PH",
        availableLanguage: ["English", "Filipino"],
      },
      sameAs: [SOCIAL.facebook, SOCIAL.instagram, SOCIAL.tiktok],
      makesOffer: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Self-drive car rental",
            description:
              "Rent a sedan, SUV, MPV or pickup with daily, weekly and monthly rates.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Car rental with driver",
            description:
              "Chauffeured car rental for city trips, out-of-town travel and airport transfers.",
          },
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "en-PH",
      publisher: { "@id": `${SITE_URL}/#business` },
    },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ_GROUPS.flatMap((group) =>
          group.items.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          }))
        ),
      },
  ],
};
