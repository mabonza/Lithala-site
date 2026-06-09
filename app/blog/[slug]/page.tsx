import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/animations/FadeIn";
import { CTASection } from "@/components/sections/CTASection";
import { BreadcrumbJsonLd, ArticleJsonLd } from "@/components/seo/JsonLd";
import { Calendar, Clock, ArrowLeft, Share2 } from "lucide-react";
import { formatDate } from "@/lib/utils";

const mockPost = {
  title: "Understanding ISO 45001:2018 — A Practical Guide for South African Businesses",
  excerpt: "ISO 45001 replaces OHSAS 18001 and sets new standards for occupational health and safety management. Here's what you need to know to achieve and maintain certification.",
  slug: "understanding-iso-45001-south-africa",
  publishedAt: "2024-10-15",
  categories: ["ISO Standards"],
  readTime: "8 min read",
  content: `
ISO 45001:2018 is the international standard for Occupational Health and Safety Management Systems (OHSMS).
It replaced the widely used OHSAS 18001 standard and introduced a more structured, risk-based approach
to worker safety and wellbeing.

## Why ISO 45001 Matters

For South African businesses, ISO 45001 certification demonstrates a commitment to worker safety that
goes beyond compliance with the Occupational Health and Safety Act (OHS Act). It provides a systematic
framework for identifying hazards, assessing risks, and implementing controls that protect your workforce.

## Key Requirements of ISO 45001

The standard is built on the High Level Structure (HLS) common to all new ISO management systems.
Key requirements include:

**Context of the Organisation**
Understanding your external and internal context, and identifying interested parties whose expectations
must be considered in your OHSMS.

**Leadership and Worker Participation**
Top management must demonstrate visible leadership, and workers at all levels must be able to participate
in OHSMS processes.

**Planning**
A structured approach to identifying hazards, assessing risks, and planning actions to address them.

**Support**
Ensuring adequate resources, competence, awareness, and communication to support the OHSMS.

**Operation**
Implementing planned processes, including emergency preparedness and response.

**Performance Evaluation**
Monitoring, measurement, analysis, and evaluation of OHSMS performance.

**Improvement**
Continual improvement through incident investigation, nonconformity management, and management review.

## The Certification Process

Achieving ISO 45001 certification involves four key steps:

1. **Gap Analysis**: Assess your current OHSMS against ISO 45001 requirements
2. **Implementation**: Develop and implement the required processes and documentation
3. **Internal Audit**: Verify conformance before the external audit
4. **Certification Audit**: Third-party assessment by an accredited certification body

## How Lithala Services Can Help

Our ISO 45001 consultants have guided numerous South African organisations through the certification
process. We provide gap analysis, documentation development, training, internal audits, and management
review facilitation to ensure your certification journey is efficient and successful.

Contact us today to discuss your ISO 45001 implementation project.
  `,
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return {
    title: `${mockPost.title} | Lithala Services Blog`,
    description: mockPost.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return (
    <>
      <ArticleJsonLd
        title={mockPost.title}
        description={mockPost.excerpt}
        publishedAt={mockPost.publishedAt}
        url={`https://www.lithala.com/blog/${slug}`}
      />
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "https://www.lithala.com" },
        { name: "Blog", url: "https://www.lithala.com/blog" },
        { name: mockPost.title, url: `https://www.lithala.com/blog/${slug}` },
      ]} />

      {/* Hero */}
      <section className="gradient-hero pt-36 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <Link href="/blog" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8 transition-colors">
              <ArrowLeft size={16} /> Back to Blog
            </Link>
            <div className="flex flex-wrap gap-3 mb-5">
              {mockPost.categories.map((cat) => (
                <span key={cat} className="bg-teal-600 text-white text-xs font-bold px-3 py-1.5 rounded-full">{cat}</span>
              ))}
            </div>
            <h1 className="text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
              {mockPost.title}
            </h1>
            <div className="flex flex-wrap items-center gap-5 text-white/50 text-sm">
              <span className="flex items-center gap-1.5">
                <Calendar size={14} /> {formatDate(mockPost.publishedAt)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} /> {mockPost.readTime}
              </span>
              <button className="flex items-center gap-1.5 hover:text-white transition-colors ml-auto">
                <Share2 size={14} /> Share
              </button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Article content */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-12">
            <article className="lg:col-span-3">
              <FadeIn>
                <div className="prose prose-lg max-w-none prose-headings:font-black prose-headings:text-charcoal-800 prose-p:text-charcoal-600 prose-p:leading-relaxed prose-a:text-teal-600 prose-strong:text-charcoal-800">
                  {mockPost.content.split("\n\n").map((para, i) => {
                    if (para.startsWith("## ")) {
                      return <h2 key={i} className="text-2xl font-black text-charcoal-800 mt-10 mb-4">{para.slice(3)}</h2>;
                    }
                    if (para.startsWith("**") && para.endsWith("**")) {
                      return <h3 key={i} className="text-xl font-bold text-charcoal-800 mt-6 mb-2">{para.slice(2, -2)}</h3>;
                    }
                    if (para.match(/^\d\./)) {
                      const items = para.split("\n").filter(Boolean);
                      return (
                        <ol key={i} className="list-decimal pl-5 space-y-2 my-4">
                          {items.map((item, j) => <li key={j} className="text-charcoal-600">{item.replace(/^\d\.\s\*\*/, "").replace(/\*\*:/, ":")}</li>)}
                        </ol>
                      );
                    }
                    return <p key={i} className="text-charcoal-600 leading-relaxed mb-4">{para}</p>;
                  })}
                </div>

                {/* Author box */}
                <div className="mt-12 pt-8 border-t border-gray-100">
                  <div className="flex items-start gap-4 bg-charcoal-50 rounded-2xl p-6">
                    <div className="w-14 h-14 rounded-full gradient-navy flex items-center justify-center text-white font-black text-lg shrink-0">L</div>
                    <div>
                      <div className="font-bold text-charcoal-800">Lithala Services Editorial Team</div>
                      <div className="text-xs text-charcoal-400 mb-2">HSE & Environmental Specialists</div>
                      <p className="text-charcoal-500 text-sm leading-relaxed">
                        This article was written by Lithala Services&apos; team of certified HSE and environmental
                        professionals with combined expertise spanning over 50 years in the South African industry.
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </article>

            {/* Sidebar */}
            <aside>
              <div className="sticky top-24 space-y-5">
                <div className="bg-teal-700 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-3">Need Expert Advice?</h3>
                  <p className="text-white/80 text-sm mb-4">
                    Our consultants are ready to help you with ISO 45001 implementation.
                  </p>
                  <Link
                    href="/contact?enquiry=ISO+Implementation"
                    className="inline-flex items-center gap-2 bg-white text-teal-700 font-bold text-sm px-4 py-2.5 rounded-lg hover:bg-teal-50 transition-colors"
                  >
                    Get Consultation
                  </Link>
                </div>

                <div className="bg-charcoal-50 rounded-2xl p-6">
                  <h3 className="font-bold text-charcoal-800 mb-4 text-sm">Related Services</h3>
                  <div className="space-y-2">
                    {["ISO Systems Implementation", "HSE/SHE Management", "Audit & Consulting"].map((s) => (
                      <Link key={s} href="/services" className="block text-sm text-charcoal-600 hover:text-teal-600 py-2 border-b border-gray-100 last:border-0 transition-colors">
                        {s} →
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
