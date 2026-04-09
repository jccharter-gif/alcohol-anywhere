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
    desc: "Licence applications, compliance, approvals \u2014 all sorted by us. You don\u2019t touch a form.",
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
    <section className="py-32 md:py-40 px-6">
      <div ref={ref} className="max-w-4xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ color: "#C9A96E" }}
          className="text-[11px] tracking-[3px] uppercase mb-3"
        >
          How it works
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ color: "#F5F0E8" }}
          className="text-3xl md:text-4xl font-medium mb-24"
        >
          Three steps. Zero stress.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 relative">
          {/* Connecting dashed line — desktop only */}
          <div
            className="hidden md:block absolute top-8 left-[calc(16.67%+32px)] right-[calc(16.67%+32px)] h-0"
            style={{ borderTop: "2px dashed rgba(201,169,110,0.3)" }}
          />

          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
              className="text-center relative px-4 md:px-8"
            >
              <div
                style={{
                  borderColor: "#C9A96E",
                  color: "#C9A96E",
                  background: "#0D0D0D",
                }}
                className="w-16 h-16 rounded-full border-2 flex items-center justify-center text-xl font-medium mx-auto mb-6 relative z-10"
              >
                {s.num}
              </div>
              <h3
                style={{ color: "#F5F0E8" }}
                className="text-xl font-medium mb-3"
              >
                {s.title}
              </h3>
              <p
                style={{ color: "rgba(255,255,255,0.4)", lineHeight: "1.8" }}
                className="text-sm max-w-[260px] mx-auto"
              >
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
