import type { Metadata } from "next";

interface SEOProps {
  title: string;
  description?: string;
  image?: string;
  noIndex?: boolean;
  keywords?: string[];
  canonicalUrl?: string;
}

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
const DEFAULT_DESC = "Discover products, watch livestreams, and shop from your favorite creators on Teamart.";
const DEFAULT_IMAGE = `${APP_URL}/images/og-default.jpg`;

export function generateSEO({
  title,
  description,
  image,
  noIndex,
  keywords,
  canonicalUrl,
}: SEOProps): Metadata {
  const desc = description ?? DEFAULT_DESC;
  const img = image ?? DEFAULT_IMAGE;

  return {
    title,
    description: desc,
    keywords: keywords?.join(", "),
    ...(noIndex && { robots: { index: false, follow: false } }),
    openGraph: {
      title,
      description: desc,
      images: [{ url: img, width: 1200, height: 630, alt: title }],
      url: canonicalUrl,
      siteName: "Teamart",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: desc,
      images: [img],
    },
    ...(canonicalUrl && { alternates: { canonical: canonicalUrl } }),
  };
}
