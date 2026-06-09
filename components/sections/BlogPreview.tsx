import { BlogCard } from "@/components/cards/BlogCard";
import { FadeIn } from "@/components/animations/FadeIn";
import { Button } from "@/components/ui/Button";

const mockPosts = [
  {
    title: "Understanding ISO 45001:2018 — A Practical Guide for South African Businesses",
    excerpt: "ISO 45001 replaces OHSAS 18001 and sets new standards for occupational health and safety management. Here's what you need to know to achieve and maintain certification.",
    slug: "understanding-iso-45001-south-africa",
    publishedAt: "2024-10-15",
    categories: ["ISO Standards"],
    mainImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80&auto=format&fit=crop",
  },
  {
    title: "The OHS Act and Your Legal Obligations as an Employer in 2024",
    excerpt: "South Africa's Occupational Health and Safety Act places clear obligations on employers. Are you compliant? This guide breaks down your key duties and what happens if you're not.",
    slug: "ohs-act-employer-obligations-2024",
    publishedAt: "2024-09-28",
    categories: ["Health & Safety"],
    mainImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80&auto=format&fit=crop",
  },
  {
    title: "How to Reduce Your Carbon Footprint Through ISO 50001 Energy Management",
    excerpt: "Energy costs are rising across South Africa. ISO 50001 energy management systems help organisations systematically reduce consumption, cut costs, and report on sustainability.",
    slug: "iso-50001-energy-management-carbon-footprint",
    publishedAt: "2024-09-10",
    categories: ["Energy Management"],
    mainImage: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80&auto=format&fit=crop",
  },
];

export function BlogPreview() {
  return (
    <section className="section-padding bg-charcoal-50">
      <div className="container-max">
        <FadeIn className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 font-semibold text-sm px-4 py-2 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-teal-500" />
            Latest Insights
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-charcoal-800 mb-5">
            News, Guides &{" "}
            <span className="text-gradient">Expert Insights</span>
          </h2>
          <p className="text-charcoal-500 text-lg max-w-2xl mx-auto">
            Stay informed on HSE legislation, environmental standards, ISO updates, and best
            practice from our team of South African specialists.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-12">
          {mockPosts.map((post, index) => (
            <BlogCard key={post.slug} {...post} index={index} />
          ))}
        </div>

        <div className="text-center">
          <Button href="/blog" variant="outline" size="lg">
            View All Articles →
          </Button>
        </div>
      </div>
    </section>
  );
}
