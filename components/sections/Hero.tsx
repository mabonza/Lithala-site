"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronDown, ShieldCheck, Leaf, Award } from "lucide-react";

const badges = [
  { icon: ShieldCheck, label: "ISO 45001 Expertise" },
  { icon: Leaf, label: "Environmental Specialists" },
  { icon: Award, label: "15+ Years Experience" },
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background video */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center"
        >
          <source src="/4846780.mp4" type="video/mp4" />
        </video>
        {/* Dark gradient overlay so text stays readable */}
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950/75 via-navy-900/65 to-teal-900/55" />
      </div>

      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Decorative orbs */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-[10%] w-72 h-72 rounded-full bg-teal-500 blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 left-[5%] w-96 h-96 rounded-full bg-navy-500 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-20">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6 sm:mb-8"
          >
            <div className="h-px w-8 sm:w-12 bg-teal-400 shrink-0" />
            <span className="text-teal-400 font-semibold text-xs sm:text-sm tracking-widest uppercase">
              South Africa&apos;s Trusted HSE Consultancy
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.1] mb-6"
          >
            Creating{" "}
            <span className="text-gradient">Safer</span>,{" "}
            Efficient &{" "}
            <span className="text-gradient">Sustainable</span>{" "}
            Workplaces
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-white/70 text-base sm:text-xl max-w-2xl leading-relaxed mb-10"
          >
            Expert HSE, environmental, ISO management, and operational excellence solutions
            that protect your people, ensure compliance, and drive measurable business performance.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 mb-10 sm:mb-14"
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-bold px-6 sm:px-8 py-4 rounded-xl text-base sm:text-lg shadow-2xl shadow-teal-900/40 transition-all duration-200 hover:shadow-teal-500/30 hover:scale-[1.02]"
            >
              Request a Consultation
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/training"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white font-bold px-6 sm:px-8 py-4 rounded-xl text-base sm:text-lg hover:bg-white/10 hover:border-white/50 transition-all duration-200"
            >
              View Training Courses
            </Link>
          </motion.div>

          {/* Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-3"
          >
            {badges.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 px-3 py-2 rounded-full text-xs sm:text-sm font-medium">
                <Icon size={13} className="text-teal-400" />
                {label}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={20} />
      </motion.div>
    </section>
  );
}
