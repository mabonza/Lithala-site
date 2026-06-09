import type { Metadata } from "next";
import { services } from "@/lib/data";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { FadeIn } from "@/components/animations/FadeIn";
import { CTASection } from "@/components/sections/CTASection";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Services | HSE, Environmental & ISO Consulting South Africa",
  description:
    "Comprehensive HSE, environmental, ISO systems, energy management, risk assessment, and business continuity services tailored for South African businesses.",
};

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "https://www.lithala.com" },
        { name: "Services", url: "https://www.lithala.com/services" },
      ]} />

      {/* Hero */}
      <section className="gradient-hero pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-12 bg-teal-400" />
              <span className="text-teal-400 font-semibold text-sm tracking-widest uppercase">What We Offer</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-black text-white mb-6">
              End-to-End{" "}
              <span className="text-teal-400">HSE & Environmental</span>
              <br />Solutions
            </h1>
            <p className="text-white/70 text-xl max-w-3xl leading-relaxed">
              From strategic consulting to hands-on implementation — every service we offer
              is designed to protect your people, ensure compliance, and create measurable value.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-charcoal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <p className="text-charcoal-500 text-lg max-w-3xl mx-auto">
              Each service is tailored to your industry, scale, and regulatory requirements.
              We combine international best practice with deep knowledge of South African legislation.
            </p>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={service.slug} {...service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Why our approach */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <h2 className="text-4xl font-black text-charcoal-800 mb-5">
                Our Consulting{" "}
                <span className="text-gradient">Approach</span>
              </h2>
              <div className="space-y-6">
                {[
                  { step: "01", title: "Assess", desc: "We start with a comprehensive gap analysis to understand your current position against legal requirements and best practice." },
                  { step: "02", title: "Plan", desc: "We develop a tailored implementation roadmap with clear milestones, responsibilities, and measurable outcomes." },
                  { step: "03", title: "Implement", desc: "Our team works alongside yours to develop systems, train staff, and embed new practices into daily operations." },
                  { step: "04", title: "Sustain", desc: "We support you through internal audits, management reviews, and continuous improvement to maintain excellence." },
                ].map(({ step, title, desc }) => (
                  <div key={step} className="flex gap-5">
                    <div className="w-12 h-12 rounded-xl bg-teal-600 text-white font-black text-sm flex items-center justify-center shrink-0">
                      {step}
                    </div>
                    <div>
                      <h3 className="font-bold text-charcoal-800 mb-1">{title}</h3>
                      <p className="text-charcoal-500 text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
            <FadeIn direction="left" className="bg-navy-900 rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-6">Industries We Serve</h3>
              <div className="grid grid-cols-2 gap-3">
                {["Mining & Resources", "Manufacturing", "Construction", "Oil & Gas", "Healthcare", "Government", "Agriculture", "Transportation", "Retail & FMCG", "Financial Services"].map((industry) => (
                  <div key={industry} className="flex items-center gap-2 text-sm text-white/70">
                    <div className="w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0" />
                    {industry}
                  </div>
                ))}
              </div>
              <div className="mt-8 p-5 bg-white/5 rounded-xl">
                <p className="text-white/60 text-sm leading-relaxed">
                  &ldquo;Don&apos;t see your industry? We serve organisations across all sectors.
                  Contact us to discuss your specific requirements.&rdquo;
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
