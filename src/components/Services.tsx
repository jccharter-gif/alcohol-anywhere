"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    num: "01",
    title: "Liquor licence procurement",
    desc: "Secure legal permissions to sell alcohol at any venue — powered by one of Victoria's rarest standalone licences.",
  },
  {
    num: "02",
    title: "Bar and bar staff",
    desc: "Professional mobile bar setup with RSA-certified bartenders who know how to run a room.",
  },
  {
    num: "03",
    title: "Event planning and support",
    desc: "From paperwork to pour, we handle the logistics so you can focus on your guests.",
  },
];

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="py-24 px-6">
      <div ref={ref} className="max-w-6xl mx-auto">
        <p className="text-gold text-[11px] tracking-[3px] uppercase mb-3">
          What we do
        </p>
        <h2 className="text-cream text-3xl md:text-4xl font-medium mb-16">
          Everything your event needs
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
              className="bg-darkCard rounded-xl p-8 border border-white/[0.04] relative overflow-hidden"
            >
              {/* Watermark number */}
              <span className="absolute top-4 right-4 text-6xl font-medium text-gold/20 leading-none select-none">
                {s.num}
              </span>

              {/* Gold accent bar */}
              <div className="h-[2px] w-12 bg-gold rounded-full mb-6" />

              <h3 className="text-cream text-lg font-medium mb-3 relative">
                {s.title}
              </h3>
              <p className="text-white/45 text-sm leading-relaxed relative">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
