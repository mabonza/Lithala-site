import type { Metadata } from "next";
import { trainingCourses } from "@/lib/data";
import { FadeIn } from "@/components/animations/FadeIn";
import { CTASection } from "@/components/sections/CTASection";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Monitor, Clock, Award, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { CourseCard } from "@/components/cards/CourseCard";

export const metadata: Metadata = {
  title: "Online Courses | HSE E-Learning South Africa",
  description:
    "Self-paced online HSE, ISO, environmental, and risk management e-learning courses. Study anytime, anywhere. Certificates on completion.",
};

const elearningCourses = trainingCourses.filter((c) => c.deliveryMethods.includes("E-Learning"));

export default function OnlineCoursesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "https://www.lithala.com" },
        { name: "Online Courses", url: "https://www.lithala.com/online-courses" },
      ]} />

      {/* Hero */}
      <section className="gradient-hero pt-36 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-3xl">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-12 bg-teal-400" />
              <span className="text-teal-400 font-semibold text-sm tracking-widest uppercase">E-Learning</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-black text-white mb-6">
              Learn at Your{" "}
              <span className="text-teal-400">Own Pace</span>
            </h1>
            <p className="text-white/70 text-xl leading-relaxed">
              Self-paced online courses built for the South African workplace.
              Study anywhere, earn digital certificates, and apply knowledge immediately.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Monitor, title: "Study Anywhere", desc: "Access from any device, anytime" },
              { icon: Clock, title: "Self-Paced", desc: "Complete in your own time" },
              { icon: Award, title: "Digital Certificates", desc: "Shareable, verifiable certificates" },
              { icon: CheckCircle2, title: "Legislation-Aligned", desc: "Up-to-date with SA regulations" },
            ].map(({ icon: Icon, title, desc }) => (
              <FadeIn key={title} className="text-center p-5 bg-charcoal-50 rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-navy-100 text-navy-600 flex items-center justify-center mx-auto mb-3">
                  <Icon size={22} />
                </div>
                <h3 className="font-bold text-charcoal-800 mb-1 text-sm">{title}</h3>
                <p className="text-charcoal-400 text-xs">{desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="section-padding bg-charcoal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="mb-10">
            <h2 className="text-3xl font-black text-charcoal-800 mb-3">
              Available Online Courses
            </h2>
            <p className="text-charcoal-500">
              {elearningCourses.length} courses available for e-learning.
              Looking for a course not listed? <Link href="/contact" className="text-teal-600 font-semibold hover:underline">Contact us</Link> — we add new courses regularly.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {elearningCourses.map((course, index) => (
              <CourseCard key={course.slug} {...course} index={index} />
            ))}
          </div>

          <FadeIn className="mt-12 bg-navy-800 rounded-2xl p-8 text-white text-center">
            <h3 className="text-2xl font-bold mb-3">Corporate E-Learning Packages</h3>
            <p className="text-white/70 max-w-xl mx-auto mb-6">
              Enrol your entire team with our corporate packages. Track completions,
              generate compliance reports, and get group discounts from 10+ learners.
            </p>
            <Link
              href="/contact?enquiry=Training+Enquiry"
              className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-bold px-6 py-3 rounded-xl transition-colors"
            >
              Get Corporate Pricing
            </Link>
          </FadeIn>
        </div>
      </section>

      <CTASection />
    </>
  );
}
