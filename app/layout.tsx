import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { OrganizationJsonLd } from "@/components/seo/JsonLd";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Lithala Services | HSE, Environmental & ISO Consultancy South Africa",
    template: "%s | Lithala Services",
  },
  description:
    "South Africa's trusted HSE, environmental, ISO management, and operational excellence consultancy. Audit, consulting, training, and risk management solutions.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.lithala.com"),
  keywords: [
    "HSE consultancy South Africa",
    "SHE management",
    "ISO 45001",
    "ISO 14001",
    "environmental management",
    "safety training",
    "OHS Act compliance",
    "risk assessment",
    "SHEQ management",
  ],
  authors: [{ name: "Lithala Services" }],
  creator: "Lithala Services",
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.lithala.com",
    siteName: "Lithala Services",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang="en-ZA" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-white antialiased">
        <OrganizationJsonLd />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
      {gaId && <GoogleAnalytics gaId={gaId} />}
    </html>
  );
}
