import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { services } from "@/lib/data";
import { FadeIn } from "@/components/animations/FadeIn";
import { CTASection } from "@/components/sections/CTASection";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, ArrowRight, Phone } from "lucide-react";

const serviceImages: Record<string, string> = {
  "audit-consulting":           "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1600&q=80&auto=format&fit=crop",
  "hse-she-management":         "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80&auto=format&fit=crop",
  "environmental-management":   "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600&q=80&auto=format&fit=crop",
  "energy-management":          "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1600&q=80&auto=format&fit=crop",
  "iso-systems-implementation": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80&auto=format&fit=crop",
  "operational-efficiency":     "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=1600&q=80&auto=format&fit=crop",
  "chemical-risk-assessment":   "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1600&q=80&auto=format&fit=crop",
  "machine-risk-assessment":    "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1600&q=80&auto=format&fit=crop",
  "business-continuity":        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80&auto=format&fit=crop",
  "resource-solutions":         "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1600&q=80&auto=format&fit=crop",
};

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: `${service.title} | Lithala Services`,
    description: service.shortDesc,
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const relatedServices = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "https://www.lithala.com" },
        { name: "Services", url: "https://www.lithala.com/services" },
        { name: service.title, url: `https://www.lithala.com/services/${slug}` },
      ]} />

      {/* Hero */}
      <section className="relative pt-36 pb-24 overflow-hidden">
        {/* Background photo */}
        <div className="absolute inset-0">
          <Image
            src={serviceImages[slug] ?? serviceImages["hse-she-management"]}
            alt={service.title}
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-navy-950/95 via-navy-900/90 to-teal-900/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <nav className="flex items-center gap-2 text-white/50 text-sm mb-8">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <Link href="/services" className="hover:text-white transition-colors">Services</Link>
              <span>/</span>
              <span className="text-white">{service.title}</span>
            </nav>
            <div className="max-w-3xl">
              <span className="text-teal-400 font-semibold text-sm tracking-widest uppercase">Service</span>
              <h1 className="text-5xl lg:text-6xl font-black text-white mt-3 mb-6 leading-tight">
                {service.title}
              </h1>
              <p className="text-white/70 text-xl leading-relaxed mb-8">{service.shortDesc}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button href="/contact?enquiry=Consultation" variant="teal" size="lg">
                  Get Started Today
                </Button>
                <Button href="/contact" variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 hover:border-white/50">
                  Request a Quote
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Main content */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left: Description */}
            <div className="lg:col-span-2">
              <FadeIn>
                <h2 className="text-3xl font-black text-charcoal-800 mb-6">About This Service</h2>
                <p className="text-charcoal-500 text-lg leading-relaxed mb-8">{service.description}</p>

                <h3 className="text-2xl font-bold text-charcoal-800 mb-5">Key Benefits</h3>
                <div className="grid sm:grid-cols-2 gap-4 mb-10">
                  {service.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-start gap-3 p-4 bg-teal-50 rounded-xl border border-teal-100">
                      <CheckCircle2 size={18} className="text-teal-600 mt-0.5 shrink-0" />
                      <span className="text-charcoal-700 text-sm font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-navy-800 rounded-2xl p-7 text-white">
                  <h3 className="text-xl font-bold mb-3">Ready to Get Started?</h3>
                  <p className="text-white/70 mb-5">
                    Speak with one of our specialists to discuss your requirements and how we can help.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link
                      href={`/contact?enquiry=Consultation&service=${service.slug}`}
                      className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-bold px-6 py-3 rounded-xl transition-colors"
                    >
                      Request Consultation <ArrowRight size={16} />
                    </Link>
                    <a
                      href="tel:+27824214001"
                      className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3 rounded-xl hover:bg-white/10 transition-colors"
                    >
                      <Phone size={16} /> Call Us Now
                    </a>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right: Sidebar */}
            <div className="lg:col-span-1">
              <FadeIn direction="left" className="sticky top-24 space-y-6">
                <div className="bg-charcoal-50 rounded-2xl p-6 border border-gray-100">
                  <h3 className="font-bold text-charcoal-800 mb-4">Quick Enquiry</h3>
                  <p className="text-charcoal-500 text-sm mb-4">
                    Need more information? Our team responds within 1 business day.
                  </p>
                  <Button href={`/contact?enquiry=Consultation&service=${service.slug}`} variant="primary" className="w-full justify-center">
                    Send Enquiry
                  </Button>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-gray-100">
                  <h3 className="font-bold text-charcoal-800 mb-4">Related Services</h3>
                  <div className="space-y-3">
                    {relatedServices.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        className="block text-sm text-charcoal-600 hover:text-teal-600 py-2 border-b border-gray-100 last:border-0 transition-colors flex items-center justify-between group"
                      >
                        {s.title}
                        <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="bg-teal-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold mb-2">Download Our Profile</h3>
                  <p className="text-white/80 text-sm mb-4">Get our full company profile and service brochure.</p>
                  <a
                    href="/Lithala-Company-Profile.pdf"
                    download
                    className="inline-flex items-center gap-2 bg-white text-teal-700 font-bold text-sm px-4 py-2.5 rounded-lg hover:bg-teal-50 transition-colors"
                  >
                    Download PDF
                  </a>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
