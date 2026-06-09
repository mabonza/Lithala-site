import type { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.lithala.com";
const SITE_NAME = "Lithala Services";
const DEFAULT_DESCRIPTION =
  "Lithala Services — South Africa's trusted HSE, environmental, ISO, and operational excellence consultancy. Audit, consulting, training, and risk management solutions.";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;

export function generateMetadata({
  title,
  description,
  path = "",
  image,
  type = "website",
}: {
  title: string;
  description?: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const fullTitle = title.includes(SITE_NAME)
    ? title
    : `${title} | ${SITE_NAME}`;
  const metaDesc = description || DEFAULT_DESCRIPTION;
  const url = `${SITE_URL}${path}`;
  const ogImage = image || DEFAULT_IMAGE;

  return {
    title: fullTitle,
    description: metaDesc,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description: metaDesc,
      url,
      siteName: SITE_NAME,
      images: [{ url: ogImage, width: 1200, height: 630, alt: fullTitle }],
      type,
      locale: "en_ZA",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: metaDesc,
      images: [ogImage],
    },
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    },
  };
}

export const siteUrl = SITE_URL;
export const siteName = SITE_NAME;
