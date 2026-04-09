"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    num: "01",
    title: "The licence",
    desc: "We hold a rare standalone liquor licence with minimal conditions — one of the oldest in Victoria. It lets you legally sell alcohol at venues that don\u2019t have their own licence. Warehouses, private properties, parks, galleries — if you can host there, we can licence it.",
  },
  {
    num: "02",
    title: "The bar",
    desc: "Full mobile bar setups tailored to your event. From sleek portable units to premium glassware, we bring everything needed to run a proper bar — not a fold-out table with plastic cups.",
  },
  {
    num: "03",
    title: "The crew",
    desc: "RSA-certified bartenders who know service, not just pouring. Professional, presentable, and experienced across weddings, corporate functions, festivals, and private parties.",
  },
];

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="py-28 px-6">
      <div ref={ref} className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-[#C9A96E] text-[11px] tracking-[3px] uppercase mb-3"
        >
          What we bring to your event
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-[#F5F0E8] text-3xl md:text-4xl font-medium mb-6"
        >
          Licence. Bar. Staff. Sorted.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-white/40 text-base max-w-2xl leading-relaxed mb-16"
        >
          Most event bar companies just pour drinks. We start where nobody else
          can — with the licence itself. Alcohol Anywhere holds one of
          Victoria&apos;s oldest standalone liquor licences, meaning we can
          legally authorise alcohol sales at any venue, even those without their
          own licence. Then we bring the bar, the staff, and the experience.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.12, ease: "easeOut" as const }}
              className="bg-[#111111] rounded-xl p-8 border border-white/[0.04] relative overflow-hidden group hover:border-white/[0.08] transition-all duration-300"
            >
              {/* Watermark number */}
              <span className="absolute top-4 right-6 text-8xl font-medium text-white/[0.03] leading-none select-none pointer-events-none">
                {s.num}
              </span>

              {/* Gold accent */}
              <div className="h-[2px] w-10 bg-[#C9A96E] rounded-full mb-6 relative z-10" />

              <h3 className="text-[#F5F0E8] text-lg font-medium mb-3 relative z-10">
                {s.title}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed relative z-10">
                {s.desc}
              </p>

              {/* Hover arrow */}
              <span className="absolute bottom-6 right-6 text-[#C9A96E] text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                &rarr;
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
