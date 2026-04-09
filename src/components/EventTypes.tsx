"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const events = [
  { icon: "W", title: "Weddings", desc: "Elegant bar service for your big day" },
  { icon: "C", title: "Corporate", desc: "Impress clients and reward teams" },
  { icon: "F", title: "Festivals", desc: "High-volume, fast service for large crowds" },
  { icon: "P", title: "Private parties", desc: "Birthdays, engagements, milestones" },
  { icon: "W", title: "Warehouse events", desc: "Unlicensed venues, fully sorted" },
  { icon: "G", title: "Charity galas", desc: "Professional service for fundraisers" },
  { icon: "E", title: "Cultural events", desc: "Community celebrations done right" },
  { icon: "T", title: "Pop-ups", desc: "Temporary bars for any occasion" },
];

export default function EventTypes() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 px-6">
      <div ref={ref} className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-[#C9A96E] text-[11px] tracking-[3px] uppercase mb-3"
        >
          Who we work with
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-[#F5F0E8] text-3xl md:text-4xl font-medium mb-16"
        >
          From warehouse raves to black-tie weddings
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {events.map((e, i) => (
            <motion.div
              key={e.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.06 }}
              className="bg-[#111111] rounded-lg p-6 border border-white/[0.04] text-center"
            >
              <span className="text-[#C9A96E] text-2xl font-medium mb-3 block">
                {e.icon}
              </span>
              <h3 className="text-[#F5F0E8] text-sm font-medium mb-1">
                {e.title}
              </h3>
              <p className="text-white/35 text-xs leading-relaxed">
                {e.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
