"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, MessageCircle } from "lucide-react";
import Link from "next/link";
import { events } from "@/lib/analytics";

export function CTASection() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-hero" />
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full border border-white/5 pointer-events-none"
      />
      <motion.div
        animate={{ rotate: [360, 0] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full border border-white/5 pointer-events-none"
      />

      <div className="container-max relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white font-semibold text-sm px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
            Ready to Get Started?
          </div>

          <h2 className="text-4xl lg:text-6xl font-black text-white mb-6 leading-tight">
            Let&apos;s Build a Safer,{" "}
            <br className="hidden sm:block" />
            <span className="text-teal-400">More Compliant</span> Tomorrow
          </h2>
          <p className="text-white/70 text-xl max-w-2xl mx-auto mb-12">
            Speak with one of our experts today. No obligation, just honest advice
            on how we can help protect your people and your business.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              onClick={() => events.consultationRequest()}
              className="inline-flex items-center gap-2 bg-white text-navy-800 font-bold px-8 py-4 rounded-xl text-lg hover:bg-teal-50 transition-all duration-200 shadow-2xl hover:scale-[1.02]"
            >
              Request a Free Consultation
              <ArrowRight size={20} />
            </Link>
            <a
              href="/Lithala-Company-Profile.pdf"
              onClick={() => events.downloadProfile()}
              className="inline-flex items-center gap-2 border-2 border-white/40 text-white font-bold px-8 py-4 rounded-xl text-lg hover:bg-white/10 hover:border-white/60 transition-all duration-200"
              download
            >
              <Download size={20} />
              Download Company Profile
            </a>
            <a
              href="https://wa.me/27000000000?text=Hello%20Lithala%20Services,%20I%20would%20like%20to%20enquire%20about%20your%20services."
              onClick={() => events.whatsappClick()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold px-6 py-4 rounded-xl text-lg transition-all duration-200 shadow-lg hover:scale-[1.02]"
            >
              <MessageCircle size={20} />
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
