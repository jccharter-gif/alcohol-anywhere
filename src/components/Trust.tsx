"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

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
        <span className="text-gold/20 text-6xl font-serif leading-none select-none">
          &ldquo;
        </span>
        <blockquote className="text-cream text-xl md:text-2xl italic font-serif leading-relaxed -mt-4">
          Hristo sorted our licence in 48 hours and had the bar set up before
          we&apos;d even finished decorating. Absolute legend.
        </blockquote>
        <p className="text-white/30 text-sm mt-4">
          — Sarah &amp; James, Warehouse Wedding, Collingwood
        </p>
      </motion.div>
    </section>
  );
}
