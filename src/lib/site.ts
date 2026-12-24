import { ADDRESS, PHONE, cities, socials } from "./content";

/** Single source of truth for SEO: metadata, sitemap, robots, manifest and JSON-LD all read from here. */
export const SITE = {
  name: "BookiRides",
  shortName: "Booki",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bookirides.com").replace(/\/$/, ""),
  title: "BookiRides - Book Ride, Delivery & Bus in Aba & Nigeria",
  description:
    "Book rides, deliveries or intercity bus seats instantly in Aba and 5+ cities. Verified drivers, real-time tracking, secure payment.",
  tagline: "Everything you need in one platform.",
  locale: "en_NG",
  themeColor: "#0a0a0a",
  brandColor: "#ffe101",
  keywords: [
    "BookiRides",
    "Booki",
    "ride hailing Aba",
    "taxi Aba",
    "book a ride Nigeria",
    "delivery service Aba",
    "logistics Aba",
    "intercity bus booking",
    "bus seat reservation Nigeria",
    "Abia State transport",
    "Port Harcourt ride",
    "Owerri ride",
  ],
} as const;

export const absoluteUrl = (path = "/") => `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;

/** Organization + LocalBusiness + WebSite structured data, rendered once in the root layout. */
export function siteJsonLd() {
  const [street, locality, region] = ADDRESS.split(",").map((s) => s.trim());
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE.url}/#organization`,
        name: SITE.name,
        url: SITE.url,
        logo: absoluteUrl("/images/logo.png"),
        telephone: PHONE,
        sameAs: socials.map((s) => s.href),
      },
      {
        "@type": "LocalBusiness",
        "@id": `${SITE.url}/#business`,
        name: SITE.name,
        url: SITE.url,
        image: absoluteUrl("/opengraph-image"),
        telephone: PHONE,
        parentOrganization: { "@id": `${SITE.url}/#organization` },
        address: {
          "@type": "PostalAddress",
          streetAddress: `${street}, ${locality}`,
          addressLocality: "Aba",
          addressRegion: region ?? "Abia State",
          addressCountry: "NG",
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "17:00",
        },
        areaServed: cities.map((name) => ({ "@type": "City", name })),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        name: SITE.name,
        url: SITE.url,
        inLanguage: "en-NG",
        publisher: { "@id": `${SITE.url}/#organization` },
      },
    ],
  };
}

const DEFAULT_OG_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: SITE.name };

/**
 * Per-page metadata. Next.js merges `openGraph`/`twitter` shallowly, so a page that sets them
 * must restate the site-wide fields (including the generated `/opengraph-image`, which is dropped
 * once a page defines its own `openGraph`); this keeps every page consistent.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website" as const,
      siteName: SITE.name,
      locale: SITE.locale,
      url: path,
      title: `${title} | ${SITE.name}`,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: `${title} | ${SITE.name}`,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}
