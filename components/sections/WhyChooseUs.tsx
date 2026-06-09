"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Clock, Award, Users, MapPin, TrendingUp } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/FadeIn";

const reasons = [
  {
    icon: Award,
    title: "Certified Expertise",
    desc: "Our consultants hold internationally recognised certifications — SAIOH, ISO Lead Auditor, SAMTRAC, and more.",
  },
  {
    icon: MapPin,
    title: "South Africa Specialists",
    desc: "Deep knowledge of South African legislation — OHS Act, NEMA, NEMAQA, NWA — ensuring full local compliance.",
  },
  {
    icon: Clock,
    title: "Rapid Deployment",
    desc: "We mobilise quickly, delivering expert resources to your site when you need them most, without compromise.",
  },
  {
    icon: Users,
    title: "Industry Experience",
    desc: "Proven track record across mining, manufacturing, construction, healthcare, government, and more.",
  },
  {
    icon: TrendingUp,
    title: "Measurable Results",
    desc: "We track and report on KPIs that matter — incident rates, compliance scores, energy savings, and ROI.",
  },
  {
    icon: CheckCircle2,
    title: "End-to-End Service",
    desc: "From initial assessment through to certification and ongoing support — we're your long-term partner.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side */}
          <FadeIn direction="right">
            <div className="inline-flex items-center gap-2 bg-navy-50 text-navy-600 font-semibold text-sm px-4 py-2 rounded-full mb-5">
              <span className="w-2 h-2 rounded-full bg-navy-500" />
              Why Lithala Services
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-charcoal-800 mb-5 leading-tight">
              Your Partner in{" "}
              <span className="text-gradient">Compliance &amp; Excellence</span>
            </h2>
            <p className="text-charcoal-500 text-lg leading-relaxed mb-8">
              With over 15 years serving South African businesses, we combine global best practice
              with local expertise to deliver results that protect your people and your bottom line.
            </p>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-6 pt-6 border-t border-gray-100">
              <div>
                <div className="text-3xl font-black text-navy-600">500+</div>
                <div className="text-sm text-charcoal-500">Companies Served</div>
              </div>
              <div>
                <div className="text-3xl font-black text-teal-600">15+</div>
                <div className="text-sm text-charcoal-500">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-black text-navy-600">98%</div>
                <div className="text-sm text-charcoal-500">Client Retention</div>
              </div>
            </div>
          </FadeIn>

          {/* Right side - reasons grid */}
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {reasons.map(({ icon: Icon, title, desc }) => (
              <StaggerItem key={title}>
                <div className="group p-5 rounded-xl border border-gray-100 hover:border-teal-200 hover:shadow-lg transition-all duration-300 hover:bg-teal-50/30">
                  <div className="w-10 h-10 rounded-lg bg-teal-100 text-teal-600 flex items-center justify-center mb-4 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-bold text-charcoal-800 mb-2">{title}</h3>
                  <p className="text-charcoal-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
