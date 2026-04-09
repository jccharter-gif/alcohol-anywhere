"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    num: "01",
    title: "The licence",
    desc: "We hold a rare standalone liquor licence with minimal conditions \u2014 one of the oldest in Victoria. It lets you legally sell alcohol at venues that don\u2019t have their own licence. Warehouses, private properties, parks, galleries \u2014 if you can host there, we can licence it.",
  },
  {
    num: "02",
    title: "The bar",
    desc: "Full mobile bar setups tailored to your event. From sleek portable units to premium glassware, we bring everything needed to run a proper bar \u2014 not a fold-out table with plastic cups.",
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
    <section id="services" className="py-32 md:py-40 px-6">
      <div ref={ref} className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ color: "#C9A96E" }}
          className="text-[11px] tracking-[3px] uppercase mb-3"
        >
          What we bring to your event
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ color: "#F5F0E8" }}
          className="text-3xl md:text-4xl font-medium mb-6"
        >
          Licence. Bar. Staff. Sorted.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          style={{ color: "rgba(255,255,255,0.4)" }}
          className="text-base max-w-2xl leading-relaxed mb-20"
        >
          Most event bar companies just pour drinks. We start where nobody else
          can — with the licence itself. Alcohol Anywhere holds one of
          Victoria&apos;s oldest standalone liquor licences, meaning we can
          legally authorise alcohol sales at any venue, even those without their
          own licence. Then we bring the bar, the staff, and the experience.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.2 + i * 0.12,
                ease: "easeOut" as const,
              }}
              style={{
                background: "#111111",
                borderColor: "rgba(255,255,255,0.06)",
              }}
              className="border rounded-xl p-10 relative overflow-hidden group hover:!border-white/[0.12] hover:-translate-y-1 transition-all duration-300"
            >
              {/* Watermark number */}
              <span
                style={{ color: "rgba(255,255,255,0.03)" }}
                className="absolute top-4 right-6 text-8xl font-medium leading-none select-none pointer-events-none"
              >
                {s.num}
              </span>

              {/* Gold accent */}
              <div
                style={{ background: "#C9A96E" }}
                className="h-[2px] w-10 rounded-full mb-6 relative z-10"
              />

              <h3
                style={{ color: "#F5F0E8" }}
                className="text-xl font-medium mb-4 relative z-10"
              >
                {s.title}
              </h3>
              <p
                style={{ color: "rgba(255,255,255,0.45)", lineHeight: "1.8" }}
                className="text-sm relative z-10"
              >
                {s.desc}
              </p>

              {/* Hover arrow */}
              <span
                style={{ color: "#C9A96E" }}
                className="absolute bottom-8 right-8 text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                &rarr;
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
