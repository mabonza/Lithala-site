interface JsonLdProps {
  data: Record<string, unknown>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": ["Organization", "LocalBusiness"],
        name: "Lithala Services",
        url: "https://www.lithala.com",
        logo: "https://www.lithala.com/logo.png",
        description:
          "South Africa's trusted HSE, environmental, ISO, and operational excellence consultancy.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Johannesburg",
          addressRegion: "Gauteng",
          addressCountry: "ZA",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          email: "info@lithala.com",
          availableLanguage: "English",
        },
        sameAs: ["https://linkedin.com/company/lithala-services"],
        areaServed: "ZA",
        serviceType: [
          "HSE Consulting",
          "Environmental Management",
          "ISO Implementation",
          "Safety Training",
          "Risk Assessment",
        ],
      }}
    />
  );
}

export function CourseJsonLd({
  name,
  description,
  duration,
  url,
}: {
  name: string;
  description: string;
  duration: string;
  url: string;
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Course",
        name,
        description,
        provider: {
          "@type": "Organization",
          name: "Lithala Services",
          url: "https://www.lithala.com",
        },
        timeRequired: duration,
        url,
        inLanguage: "en-ZA",
        educationalLevel: "Professional",
      }}
    />
  );
}

export function ArticleJsonLd({
  title,
  description,
  publishedAt,
  url,
  imageUrl,
}: {
  title: string;
  description: string;
  publishedAt: string;
  url: string;
  imageUrl?: string;
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: title,
        description,
        datePublished: publishedAt,
        url,
        image: imageUrl,
        publisher: {
          "@type": "Organization",
          name: "Lithala Services",
          url: "https://www.lithala.com",
        },
        author: {
          "@type": "Organization",
          name: "Lithala Services",
        },
      }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: item.url,
        })),
      }}
    />
  );
}
