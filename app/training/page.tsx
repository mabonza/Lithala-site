import type { Metadata } from "next";
import { trainingCourses } from "@/lib/data";
import { CourseCard } from "@/components/cards/CourseCard";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/FadeIn";
import { CTASection } from "@/components/sections/CTASection";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Monitor, Globe, Users, Clock, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "Training Courses | HSE, ISO & Environmental Training South Africa",
  description:
    "Accredited HSE, SHE, ISO, risk management, and environmental training courses. Available as e-learning, webinar, or on-site facilitated training across South Africa.",
};

const deliveryModes = [
  { icon: Users, title: "Facilitated Training", desc: "On-site or venue-based, led by certified facilitators. Best for hands-on learning and team training." },
  { icon: Globe, title: "Live Webinar", desc: "Interactive online sessions via Zoom or Teams. Cost-effective for remote teams and multi-site organisations." },
  { icon: Monitor, title: "E-Learning", desc: "Self-paced online modules. Complete in your own time, with digital certificates on completion." },
];

export default function TrainingPage() {
  const categories = ["All", "Safety", "Environment", "ISO", "Risk"];

  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "https://www.lithala.com" },
        { name: "Training", url: "https://www.lithala.com/training" },
      ]} />

      {/* Hero */}
      <section className="gradient-hero pt-36 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-3xl">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-12 bg-teal-400" />
              <span className="text-teal-400 font-semibold text-sm tracking-widest uppercase">Training Programmes</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-black text-white mb-6">
              Build a{" "}
              <span className="text-teal-400">Competent</span> &amp;{" "}
              <span className="text-teal-400">Compliant</span> Workforce
            </h1>
            <p className="text-white/70 text-xl leading-relaxed">
              Practical, accredited training programmes designed to equip your team with the skills
              and knowledge to protect themselves, your organisation, and the environment.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Delivery Modes */}
      <section className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-10">
            <h2 className="text-2xl font-black text-charcoal-800 mb-3">Flexible Delivery Options</h2>
            <p className="text-charcoal-500">Choose the format that suits your team and budget.</p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {deliveryModes.map(({ icon: Icon, title, desc }) => (
              <FadeIn key={title} className="flex gap-4 items-start p-6 bg-charcoal-50 rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-navy-100 text-navy-600 flex items-center justify-center shrink-0">
                  <Icon size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-charcoal-800 mb-1">{title}</h3>
                  <p className="text-charcoal-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <div className="bg-navy-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-center gap-10">
          {[
            { icon: Award, value: "11", label: "Courses Available" },
            { icon: Clock, value: "1–3", label: "Days Duration" },
            { icon: Users, value: "5 000+", label: "Learners Trained" },
            { icon: Monitor, value: "3", label: "Delivery Formats" },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-3 text-white">
              <Icon size={24} className="text-teal-400" />
              <div>
                <div className="font-black text-xl">{value}</div>
                <div className="text-white/50 text-xs">{label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Courses Grid */}
      <section className="section-padding bg-charcoal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="mb-10">
            <h2 className="text-3xl font-black text-charcoal-800 mb-3">All Training Courses</h2>
            <p className="text-charcoal-500">
              All courses are aligned with South African legislation and international standards.
              Group discounts available — contact us for custom training packages.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trainingCourses.map((course, index) => (
              <CourseCard key={course.slug} {...course} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Custom training */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-charcoal-50 rounded-3xl p-8 lg:p-12 border border-gray-100">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <FadeIn>
                <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">Custom Solutions</span>
                <h2 className="text-3xl lg:text-4xl font-black text-charcoal-800 mt-3 mb-4">
                  Need Bespoke Training?
                </h2>
                <p className="text-charcoal-500 leading-relaxed mb-6">
                  We develop custom training programmes tailored to your industry, processes, and specific
                  risk profile. From induction programmes to management-level workshops — we design, facilitate,
                  and assess training that delivers real behavioural change.
                </p>
                <ul className="space-y-2">
                  {["Customised course content for your industry", "Training Needs Analysis (TNA)", "Blended learning programmes", "Competency assessment and certification", "Training records management"].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-charcoal-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeIn>
              <FadeIn direction="left" className="text-center">
                <div className="bg-navy-800 rounded-2xl p-8 text-white inline-block w-full">
                  <div className="text-5xl font-black text-teal-400 mb-3">Custom</div>
                  <div className="text-white/80 mb-6">Training Solutions</div>
                  <p className="text-white/60 text-sm mb-6">
                    Contact us for a Training Needs Analysis and customised programme proposal.
                  </p>
                  <a
                    href="/contact?enquiry=Training+Enquiry"
                    className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-bold px-6 py-3 rounded-xl transition-colors"
                  >
                    Get a Custom Quote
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
