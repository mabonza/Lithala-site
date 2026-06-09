"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, Monitor, Users, Globe, ArrowRight, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

const categoryColors: Record<string, string> = {
  Safety: "bg-navy-100 text-navy-700",
  Environment: "bg-green-100 text-green-700",
  ISO: "bg-teal-100 text-teal-700",
  Risk: "bg-orange-100 text-orange-700",
  Compliance: "bg-purple-100 text-purple-700",
};

const methodIcons: Record<string, React.ComponentType<{ size?: number }>> = {
  "E-Learning": Monitor,
  Webinar: Globe,
  "Facilitated Training": Users,
};

const levelColors: Record<string, string> = {
  Foundational: "text-green-600",
  Intermediate: "text-amber-600",
  Advanced: "text-red-600",
};

interface CourseCardProps {
  title: string;
  duration: string;
  category: string;
  description: string;
  deliveryMethods: string[];
  level: string;
  accreditation?: string;
  slug: string;
  index?: number;
}

export function CourseCard({
  title, duration, category, description, deliveryMethods, level, accreditation, slug, index = 0,
}: CourseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
    >
      {/* Card header */}
      <div className="bg-gradient-to-br from-navy-800 to-navy-600 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
            <BookOpen size={20} className="text-white" />
          </div>
          <span className={cn("text-xs font-bold px-2.5 py-1 rounded-full bg-white/20 text-white")}>
            {category}
          </span>
        </div>
        <h3 className="text-white font-bold text-lg mt-4 leading-tight">{title}</h3>
      </div>

      {/* Card body */}
      <div className="p-5">
        <p className="text-charcoal-500 text-sm leading-relaxed mb-4 line-clamp-3">{description}</p>

        {/* Meta */}
        <div className="space-y-2.5 mb-5">
          <div className="flex items-center gap-2 text-sm text-charcoal-600">
            <Clock size={14} className="text-teal-600" />
            <span className="font-medium">{duration}</span>
            <span className="text-charcoal-300 mx-1">·</span>
            <span className={cn("text-xs font-semibold", levelColors[level] || "text-gray-600")}>{level}</span>
          </div>
          {accreditation && (
            <div className="text-xs text-charcoal-400">{accreditation}</div>
          )}
        </div>

        {/* Delivery methods */}
        <div className="flex flex-wrap gap-2 mb-5">
          {deliveryMethods.map((method) => {
            const Icon = methodIcons[method] || BookOpen;
            return (
              <span key={method} className="flex items-center gap-1.5 text-xs bg-charcoal-50 text-charcoal-600 px-2.5 py-1 rounded-full font-medium">
                <Icon size={11} />
                {method}
              </span>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link
            href={`/training/${slug}`}
            className="flex-1 text-center text-sm font-semibold text-navy-600 border-2 border-navy-100 hover:border-navy-500 hover:bg-navy-50 rounded-lg py-2.5 transition-all duration-200"
          >
            Learn More
          </Link>
          <Link
            href={`/contact?enquiry=training&course=${slug}`}
            className="flex-1 text-center text-sm font-semibold bg-teal-600 text-white hover:bg-teal-700 rounded-lg py-2.5 transition-colors flex items-center justify-center gap-1.5"
          >
            Enquire <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
