"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const events = [
  { title: "Weddings", desc: "Elegant bar service for your big day" },
  { title: "Corporate", desc: "Impress clients and reward teams" },
  { title: "Festivals", desc: "High-volume, fast service for large crowds" },
  { title: "Private parties", desc: "Birthdays, engagements, milestones" },
  { title: "Warehouse events", desc: "Unlicensed venues, fully sorted" },
  { title: "Charity galas", desc: "Professional service for fundraisers" },
  { title: "Cultural events", desc: "Community celebrations done right" },
  { title: "Pop-ups", desc: "Temporary bars for any occasion" },
];

export default function EventTypes() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-32 md:py-40 px-6">
      <div ref={ref} className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ color: "#C9A96E" }}
          className="text-[11px] tracking-[3px] uppercase mb-3"
        >
          Who we work with
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ color: "#F5F0E8" }}
          className="text-3xl md:text-4xl font-medium mb-16"
        >
          From warehouse raves to black-tie weddings
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {events.map((e, i) => (
            <motion.div
              key={e.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.06 }}
              style={{
                background: "#111111",
                borderColor: "rgba(255,255,255,0.04)",
              }}
              className="border rounded-lg p-8 text-center group hover:!border-white/[0.12] hover:-translate-y-0.5 transition-all duration-300"
            >
              {/* Gold accent bar */}
              <div
                style={{ background: "#C9A96E" }}
                className="h-[2px] w-8 rounded-full mb-5 mx-auto"
              />
              <h3
                style={{ color: "#F5F0E8" }}
                className="text-base font-medium mb-2"
              >
                {e.title}
              </h3>
              <p
                style={{ color: "rgba(255,255,255,0.35)" }}
                className="text-sm leading-relaxed"
              >
                {e.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
