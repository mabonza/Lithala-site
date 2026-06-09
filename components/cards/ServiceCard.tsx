"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ClipboardCheck, ShieldCheck, Leaf, Zap, Award, TrendingUp, FlaskConical, Settings, RefreshCw, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  ClipboardCheck, ShieldCheck, Leaf, Zap, Award, TrendingUp,
  FlaskConical, Settings, RefreshCw, Users,
};

const colorMap: Record<string, { bg: string; icon: string; border: string; badge: string }> = {
  navy: {
    bg: "group-hover:bg-navy-800",
    icon: "bg-navy-100 text-navy-600 group-hover:bg-navy-700 group-hover:text-white",
    border: "border-navy-100 group-hover:border-navy-700",
    badge: "bg-navy-50 text-navy-600",
  },
  teal: {
    bg: "group-hover:bg-teal-800",
    icon: "bg-teal-100 text-teal-600 group-hover:bg-teal-700 group-hover:text-white",
    border: "border-teal-100 group-hover:border-teal-700",
    badge: "bg-teal-50 text-teal-700",
  },
  green: {
    bg: "group-hover:bg-teal-800",
    icon: "bg-green-100 text-green-700 group-hover:bg-green-700 group-hover:text-white",
    border: "border-green-100 group-hover:border-green-700",
    badge: "bg-green-50 text-green-700",
  },
  blue: {
    bg: "group-hover:bg-navy-700",
    icon: "bg-blue-100 text-blue-700 group-hover:bg-blue-700 group-hover:text-white",
    border: "border-blue-100 group-hover:border-blue-700",
    badge: "bg-blue-50 text-blue-700",
  },
  yellow: {
    bg: "group-hover:bg-amber-800",
    icon: "bg-amber-100 text-amber-700 group-hover:bg-amber-600 group-hover:text-white",
    border: "border-amber-100 group-hover:border-amber-600",
    badge: "bg-amber-50 text-amber-700",
  },
  purple: {
    bg: "group-hover:bg-purple-800",
    icon: "bg-purple-100 text-purple-700 group-hover:bg-purple-700 group-hover:text-white",
    border: "border-purple-100 group-hover:border-purple-700",
    badge: "bg-purple-50 text-purple-700",
  },
  orange: {
    bg: "group-hover:bg-orange-800",
    icon: "bg-orange-100 text-orange-700 group-hover:bg-orange-700 group-hover:text-white",
    border: "border-orange-100 group-hover:border-orange-700",
    badge: "bg-orange-50 text-orange-700",
  },
  red: {
    bg: "group-hover:bg-red-800",
    icon: "bg-red-100 text-red-700 group-hover:bg-red-700 group-hover:text-white",
    border: "border-red-100 group-hover:border-red-700",
    badge: "bg-red-50 text-red-700",
  },
};

interface ServiceCardProps {
  title: string;
  shortDesc: string;
  icon: string;
  slug: string;
  color?: string;
  index?: number;
}

export function ServiceCard({ title, shortDesc, icon, slug, color = "navy", index = 0 }: ServiceCardProps) {
  const Icon = iconMap[icon] || ShieldCheck;
  const colors = colorMap[color] || colorMap.navy;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <Link href={`/services/${slug}`} className={cn("group block bg-white rounded-2xl p-6 border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1", colors.border)}>
        <div className={cn("w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-all duration-300", colors.icon)}>
          <Icon size={26} />
        </div>
        <h3 className="font-bold text-lg text-charcoal-800 group-hover:text-navy-700 mb-3 transition-colors">
          {title}
        </h3>
        <p className="text-charcoal-500 text-sm leading-relaxed mb-4">{shortDesc}</p>
        <div className="flex items-center gap-1.5 text-sm font-semibold text-teal-600 group-hover:gap-3 transition-all duration-300">
          <span>Learn More</span>
          <ArrowRight size={16} />
        </div>
      </Link>
    </motion.div>
  );
}
