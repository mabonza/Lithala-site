import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { ClientLogos } from "@/components/sections/ClientLogos";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Industries } from "@/components/sections/Industries";
import { FeaturedCourses } from "@/components/sections/FeaturedCourses";
import { Testimonials } from "@/components/sections/Testimonials";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Lithala Services | HSE, Environmental & ISO Consultancy South Africa",
  description:
    "South Africa's leading HSE, environmental, ISO management, and operational excellence consultancy. We help organisations protect their people, assets, and futures.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <ClientLogos />
      <ServicesOverview />
      <WhyChooseUs />
      <Industries />
      <FeaturedCourses />
      <Testimonials />
      <BlogPreview />
      <CTASection />
    </>
  );
}
