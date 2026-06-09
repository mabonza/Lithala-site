"use client";

import { motion } from "framer-motion";
import { Mountain, Factory, HardHat, Fuel, Cross, Building2, Sprout, Truck } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Mountain, Factory, HardHat, Fuel, Cross, Building2, Sprout, Truck,
};

const industries = [
  { name: "Mining & Resources", icon: "Mountain", desc: "Hazardous operations compliance" },
  { name: "Manufacturing", icon: "Factory", desc: "Process safety & quality systems" },
  { name: "Construction", icon: "HardHat", desc: "Site safety management" },
  { name: "Oil & Gas", icon: "Fuel", desc: "Major hazard facility compliance" },
  { name: "Healthcare", icon: "Cross", desc: "Clinical & waste management" },
  { name: "Government", icon: "Building2", desc: "Public sector compliance" },
  { name: "Agriculture", icon: "Sprout", desc: "Environmental & worker safety" },
  { name: "Transportation", icon: "Truck", desc: "Fleet & logistics safety" },
];

export function Industries() {
  return (
    <section className="section-padding gradient-navy">
      <div className="container-max">
        <FadeIn className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 font-semibold text-sm px-4 py-2 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
            Industries We Serve
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-5">
            Expertise Across{" "}
            <span className="text-teal-400">Every Sector</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            From heavy industry to healthcare, we deliver tailored HSE and environmental solutions
            that meet the unique demands of each sector.
          </p>
        </FadeIn>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {industries.map(({ name, icon, desc }, index) => {
            const Icon = iconMap[icon] || Mountain;
            return (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-500/40 rounded-2xl p-6 text-center transition-all duration-300 cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-white/10 group-hover:bg-teal-600/30 flex items-center justify-center mx-auto mb-4 transition-all duration-300">
                  <Icon size={24} className="text-teal-400" />
                </div>
                <h3 className="font-bold text-white text-sm mb-1">{name}</h3>
                <p className="text-white/50 text-xs">{desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
