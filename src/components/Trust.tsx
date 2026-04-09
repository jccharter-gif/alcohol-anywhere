"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Trust() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="py-24 px-6">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" as const }}
        className="max-w-3xl mx-auto text-center"
      >
        {/* Open quote */}
        <span className="text-[#C9A96E]/20 text-6xl font-serif leading-none select-none block mb-6">
          &ldquo;
        </span>

        {/* Placeholder testimonial — replace with real ones */}
        <blockquote className="text-[#F5F0E8] text-xl md:text-2xl italic font-serif leading-relaxed">
          Hristo sorted our licence in 48 hours and had the bar set up before
          we&apos;d even finished decorating. Absolute legend.
        </blockquote>
        <p className="text-white/25 text-sm mt-6">
          — Sarah &amp; James, Warehouse Wedding, Collingwood
        </p>
      </motion.div>
    </section>
  );
}
