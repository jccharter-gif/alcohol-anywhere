"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    num: "1",
    title: "Tell us about your event",
    desc: "Call or message with your date, venue, and guest count. We\u2019ll figure out exactly what you need.",
  },
  {
    num: "2",
    title: "We handle the paperwork",
    desc: "Licence applications, compliance, approvals — all sorted by us. You don\u2019t touch a form.",
  },
  {
    num: "3",
    title: "We show up and pour",
    desc: "Bar arrives, staff set up, drinks flow. You enjoy your event.",
  },
];

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-28 px-6">
      <div ref={ref} className="max-w-4xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-[#C9A96E] text-[11px] tracking-[3px] uppercase mb-3"
        >
          How it works
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-[#F5F0E8] text-3xl md:text-4xl font-medium mb-20"
        >
          Three steps. Zero stress.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 relative">
          {/* Connecting line — desktop only */}
          <div className="hidden md:block absolute top-7 left-[calc(16.67%+28px)] right-[calc(16.67%+28px)] h-[1px] border-t border-dashed border-[#C9A96E]/25" />

          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
              className="text-center relative"
            >
              <div className="w-14 h-14 rounded-full border-2 border-[#C9A96E] flex items-center justify-center text-[#C9A96E] text-lg font-medium mx-auto mb-5 bg-[#0D0D0D]">
                {s.num}
              </div>
              <h3 className="text-[#F5F0E8] text-lg font-medium mb-2">
                {s.title}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed max-w-xs mx-auto">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
