import type { Metadata } from "next";
import { FadeIn } from "@/components/animations/FadeIn";
import { CTASection } from "@/components/sections/CTASection";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { BlogCard } from "@/components/cards/BlogCard";
import { blogCategories } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog & Insights | HSE, ISO & Environmental News South Africa",
  description:
    "Expert articles, guides, and insights on health & safety, environmental compliance, ISO standards, risk management, and operational excellence in South Africa.",
};

const mockPosts = [
  { title: "Understanding ISO 45001:2018 — A Practical Guide for South African Businesses", excerpt: "ISO 45001 replaces OHSAS 18001 and sets new standards for occupational health and safety management. Here's what you need to know.", slug: "understanding-iso-45001-south-africa", publishedAt: "2024-10-15", categories: ["ISO Standards"], mainImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80&auto=format&fit=crop" },
  { title: "The OHS Act and Your Legal Obligations as an Employer in 2024", excerpt: "South Africa's Occupational Health and Safety Act places clear obligations on employers. Are you compliant? This guide breaks down your key duties.", slug: "ohs-act-employer-obligations-2024", publishedAt: "2024-09-28", categories: ["Health & Safety"], mainImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80&auto=format&fit=crop" },
  { title: "How to Reduce Your Carbon Footprint Through ISO 50001 Energy Management", excerpt: "Energy costs are rising across South Africa. ISO 50001 energy management systems help organisations systematically reduce consumption and cut costs.", slug: "iso-50001-energy-management-carbon-footprint", publishedAt: "2024-09-10", categories: ["Energy Management"], mainImage: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80&auto=format&fit=crop" },
  { title: "NEMA Compliance: What Every Business Must Know About Environmental Law", excerpt: "South Africa's National Environmental Management Act (NEMA) imposes significant duties on businesses. Non-compliance can result in criminal prosecution.", slug: "nema-compliance-environmental-law-south-africa", publishedAt: "2024-08-22", categories: ["Environmental Compliance"], mainImage: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80&auto=format&fit=crop" },
  { title: "Top 10 Workplace Safety Risks in South African Manufacturing", excerpt: "Manufacturing remains one of South Africa's highest-risk sectors for workplace injury. We identify the top 10 risks and practical controls for each.", slug: "top-workplace-safety-risks-manufacturing-south-africa", publishedAt: "2024-08-05", categories: ["Workplace Safety"], mainImage: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=800&q=80&auto=format&fit=crop" },
  { title: "Building a Business Continuity Plan That Actually Works", excerpt: "Most business continuity plans gather dust on a shelf. Here's how to build one that will actually protect your organisation during a crisis.", slug: "building-business-continuity-plan", publishedAt: "2024-07-18", categories: ["Risk Management"], mainImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80&auto=format&fit=crop" },
];

export default function BlogPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "https://www.lithala.com" },
        { name: "Blog", url: "https://www.lithala.com/blog" },
      ]} />

      {/* Hero */}
      <section className="gradient-hero pt-36 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-3xl">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-12 bg-teal-400" />
              <span className="text-teal-400 font-semibold text-sm tracking-widest uppercase">Knowledge Hub</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-black text-white mb-6">
              Insights &{" "}
              <span className="text-teal-400">Expert Guidance</span>
            </h1>
            <p className="text-white/70 text-xl leading-relaxed">
              Stay ahead with practical guides, legislative updates, and expert commentary
              from Lithala&apos;s HSE, environmental, and ISO specialists.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-white py-8 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3">
            <button className="px-4 py-2 bg-navy-800 text-white text-sm font-semibold rounded-full transition-colors">
              All Articles
            </button>
            {blogCategories.map((cat) => (
              <button
                key={cat}
                className="px-4 py-2 bg-charcoal-50 text-charcoal-600 text-sm font-medium rounded-full hover:bg-navy-50 hover:text-navy-600 transition-colors"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="section-padding bg-charcoal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {mockPosts.map((post, index) => (
              <BlogCard key={post.slug} {...post} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-black text-charcoal-800 mb-4">Stay Informed</h2>
            <p className="text-charcoal-500 mb-8">
              Get the latest HSE legislation updates, ISO news, and practical workplace safety tips
              delivered to your inbox monthly.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="bg-navy-600 hover:bg-navy-700 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            <p className="text-xs text-charcoal-400 mt-3">No spam. Unsubscribe at any time.</p>
          </FadeIn>
        </div>
      </section>

      <CTASection />
    </>
  );
}
