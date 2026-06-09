"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  index?: number;
}

export function TestimonialCard({ name, role, company, content, rating, index = 0 }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-2xl p-7 shadow-lg border border-gray-100 flex flex-col h-full relative overflow-hidden"
    >
      {/* Quote mark decoration */}
      <div className="absolute top-4 right-5 text-navy-50">
        <Quote size={52} strokeWidth={1} />
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < rating ? "fill-amber-400 text-amber-400" : "text-gray-200"}
          />
        ))}
      </div>

      {/* Content */}
      <p className="text-charcoal-600 text-sm leading-relaxed flex-1 relative z-10 mb-5">
        &ldquo;{content}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
        <div className="w-10 h-10 rounded-full gradient-navy flex items-center justify-center text-white font-bold text-sm shrink-0">
          {name.charAt(0)}
        </div>
        <div>
          <div className="font-bold text-sm text-charcoal-800">{name}</div>
          <div className="text-xs text-charcoal-500">{role}</div>
          <div className="text-xs font-semibold text-teal-600">{company}</div>
        </div>
      </div>
    </motion.div>
  );
}
