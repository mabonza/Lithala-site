"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import { formatDate } from "@/lib/utils";

interface BlogCardProps {
  title: string;
  excerpt: string;
  slug: string;
  publishedAt: string;
  categories?: string[];
  mainImage?: string;
  index?: number;
}

export function BlogCard({ title, excerpt, slug, publishedAt, categories = [], mainImage, index = 0 }: BlogCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-48 bg-gradient-to-br from-navy-800 to-teal-700 overflow-hidden">
        {mainImage ? (
          <Image src={mainImage} alt={title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-white/20 text-6xl font-black">L</div>
          </div>
        )}
        {categories.length > 0 && (
          <div className="absolute top-3 left-3">
            <span className="text-xs font-semibold bg-teal-600 text-white px-2.5 py-1 rounded-full">
              {categories[0]}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-1.5 text-xs text-charcoal-400 mb-3">
          <Calendar size={12} />
          {formatDate(publishedAt)}
        </div>
        <h3 className="font-bold text-charcoal-800 group-hover:text-navy-600 transition-colors mb-2 line-clamp-2">
          {title}
        </h3>
        <p className="text-charcoal-500 text-sm leading-relaxed line-clamp-2 mb-4">{excerpt}</p>
        <Link
          href={`/blog/${slug}`}
          className="flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:gap-3 transition-all duration-200"
        >
          Read More <ArrowRight size={14} />
        </Link>
      </div>
    </motion.article>
  );
}
