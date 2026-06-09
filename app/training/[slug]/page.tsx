import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { trainingCourses } from "@/lib/data";
import { FadeIn } from "@/components/animations/FadeIn";
import { CTASection } from "@/components/sections/CTASection";
import { BreadcrumbJsonLd, CourseJsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Clock, Users, Monitor, Globe, Award, ArrowRight, CheckCircle2 } from "lucide-react";

export async function generateStaticParams() {
  return trainingCourses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const course = trainingCourses.find((c) => c.slug === slug);
  if (!course) return { title: "Course Not Found" };
  return {
    title: `${course.title} Training | Lithala Services`,
    description: course.description,
  };
}

const methodIcons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  "E-Learning": Monitor,
  "Webinar": Globe,
  "Facilitated Training": Users,
};

export default async function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = trainingCourses.find((c) => c.slug === slug);
  if (!course) notFound();

  const related = trainingCourses.filter((c) => c.slug !== slug && c.category === course.category).slice(0, 3);

  return (
    <>
      <CourseJsonLd
        name={course.title}
        description={course.description}
        duration={course.duration}
        url={`https://www.lithala.com/training/${slug}`}
      />
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "https://www.lithala.com" },
        { name: "Training", url: "https://www.lithala.com/training" },
        { name: course.title, url: `https://www.lithala.com/training/${slug}` },
      ]} />

      {/* Hero */}
      <section className="relative pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1600&q=80&auto=format&fit=crop"
            alt="Training session"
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
              <Link href="/training" className="hover:text-white transition-colors">Training</Link>
              <span>/</span>
              <span className="text-white">{course.title}</span>
            </nav>
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="bg-teal-600 text-white text-xs font-bold px-3 py-1.5 rounded-full">{course.category}</span>
              <span className="bg-white/10 text-white/80 text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1.5">
                <Clock size={12} /> {course.duration}
              </span>
              {course.accreditation && (
                <span className="bg-amber-500/20 text-amber-300 text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1.5">
                  <Award size={12} /> {course.accreditation}
                </span>
              )}
            </div>
            <h1 className="text-5xl lg:text-6xl font-black text-white mb-6 max-w-3xl leading-tight">
              {course.title}
            </h1>
            <p className="text-white/70 text-xl leading-relaxed max-w-2xl mb-8">{course.description}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button href={`/contact?enquiry=Training+Enquiry&course=${slug}`} variant="teal" size="lg">
                Enquire About This Course
              </Button>
              <Button href="/contact" variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 hover:border-white/50">
                Request a Quote
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Course details */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <FadeIn>
                {/* Quick info cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
                  <div className="bg-charcoal-50 rounded-xl p-4 text-center">
                    <Clock size={20} className="text-teal-600 mx-auto mb-2" />
                    <div className="font-bold text-charcoal-800">{course.duration}</div>
                    <div className="text-xs text-charcoal-400">Duration</div>
                  </div>
                  <div className="bg-charcoal-50 rounded-xl p-4 text-center">
                    <Award size={20} className="text-teal-600 mx-auto mb-2" />
                    <div className="font-bold text-charcoal-800">{course.level}</div>
                    <div className="text-xs text-charcoal-400">Level</div>
                  </div>
                  <div className="bg-charcoal-50 rounded-xl p-4 text-center">
                    <Users size={20} className="text-teal-600 mx-auto mb-2" />
                    <div className="font-bold text-charcoal-800 text-sm">{course.category}</div>
                    <div className="text-xs text-charcoal-400">Category</div>
                  </div>
                </div>

                <h2 className="text-3xl font-black text-charcoal-800 mb-5">Course Overview</h2>
                <p className="text-charcoal-500 text-lg leading-relaxed mb-8">{course.description}</p>

                <h3 className="text-2xl font-bold text-charcoal-800 mb-4">What You Will Learn</h3>
                <div className="grid sm:grid-cols-2 gap-3 mb-10">
                  {["Understanding of relevant legislation and standards", "Practical skills applicable immediately in the workplace", "Recognised certificate of completion", "Access to course materials and resources", "Assessment tools and checklists", "Group exercises and case studies"].map((item) => (
                    <div key={item} className="flex items-start gap-3 p-3 bg-teal-50 rounded-lg">
                      <CheckCircle2 size={16} className="text-teal-600 mt-0.5 shrink-0" />
                      <span className="text-charcoal-700 text-sm">{item}</span>
                    </div>
                  ))}
                </div>

                <h3 className="text-2xl font-bold text-charcoal-800 mb-5">Delivery Methods</h3>
                <div className="grid sm:grid-cols-3 gap-4 mb-8">
                  {course.deliveryMethods.map((method) => {
                    const Icon = methodIcons[method] || Users;
                    return (
                      <div key={method} className="bg-navy-800 text-white rounded-xl p-5 text-center">
                        <Icon size={28} className="text-teal-400 mx-auto mb-3" />
                        <div className="font-bold text-sm">{method}</div>
                      </div>
                    );
                  })}
                </div>

                <div className="bg-navy-800 rounded-2xl p-7 text-white">
                  <h3 className="text-xl font-bold mb-3">Book This Training</h3>
                  <p className="text-white/70 mb-5">
                    Available for groups of 5 or more. Contact us for scheduling, venue options, and pricing.
                  </p>
                  <Link
                    href={`/contact?enquiry=Training+Enquiry&course=${slug}`}
                    className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-bold px-6 py-3 rounded-xl transition-colors"
                  >
                    Book Now <ArrowRight size={16} />
                  </Link>
                </div>
              </FadeIn>
            </div>

            {/* Sidebar */}
            <div>
              <FadeIn direction="left" className="sticky top-24 space-y-5">
                <div className="bg-charcoal-50 rounded-2xl p-6">
                  <h3 className="font-bold text-charcoal-800 mb-4">Course Enquiry</h3>
                  <p className="text-charcoal-500 text-sm mb-4">Interested in this course? We respond within 1 business day.</p>
                  <Button href={`/contact?enquiry=Training+Enquiry&course=${slug}`} variant="primary" className="w-full justify-center mb-3">
                    Send Enquiry
                  </Button>
                  <Button href="/online-courses" variant="outline" className="w-full justify-center">
                    Online Courses
                  </Button>
                </div>

                {course.accreditation && (
                  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
                    <Award size={20} className="text-amber-600 mb-2" />
                    <h4 className="font-bold text-charcoal-800 text-sm mb-1">Accreditation</h4>
                    <p className="text-charcoal-500 text-xs">{course.accreditation}</p>
                  </div>
                )}

                {related.length > 0 && (
                  <div className="bg-white rounded-2xl p-6 border border-gray-100">
                    <h3 className="font-bold text-charcoal-800 mb-4">Related Courses</h3>
                    <div className="space-y-3">
                      {related.map((c) => (
                        <Link key={c.slug} href={`/training/${c.slug}`} className="flex items-center justify-between text-sm text-charcoal-600 hover:text-teal-600 py-2 border-b border-gray-100 last:border-0 group transition-colors">
                          <span>{c.title}</span>
                          <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
