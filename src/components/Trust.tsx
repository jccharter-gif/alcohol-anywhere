"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Trust() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="py-36 px-6">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" as const }}
        className="max-w-3xl mx-auto text-center"
      >
        {/* Open quote — placeholder testimonial, replace with real ones */}
        <span
          style={{ color: "rgba(201,169,110,0.2)" }}
          className="text-8xl font-serif leading-none select-none block mb-8"
        >
          &ldquo;
        </span>

        <blockquote
          style={{ color: "#F5F0E8" }}
          className="text-xl md:text-2xl italic font-serif leading-relaxed max-w-2xl mx-auto"
        >
          Hristo sorted our licence in 48 hours and had the bar set up before
          we&apos;d even finished decorating. Absolute legend.
        </blockquote>
        <p
          style={{ color: "rgba(255,255,255,0.25)" }}
          className="text-sm mt-8"
        >
          — Sarah &amp; James, Warehouse Wedding, Collingwood
        </p>
      </motion.div>
    </section>
  );
}
