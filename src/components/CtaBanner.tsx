"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function CtaBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="contact" className="py-20 px-6">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" as const }}
        className="max-w-2xl mx-auto relative overflow-hidden border border-gold/15 rounded-2xl p-14 text-center"
      >
        {/* Gold radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,169,110,0.06)_0%,transparent_60%)]" />

        <div className="relative z-10">
          <h2 className="text-cream text-3xl font-medium">
            Ready to license your next event?
          </h2>
          <p className="text-white/35 mt-3 mb-8">
            Free consultation. No obligation. Just a conversation about your
            event.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center bg-[#C9A96E] text-[#0D0D0D] px-10 py-4 rounded-lg font-medium text-base cursor-pointer hover:opacity-90 transition"
          >
            Book a consult
          </a>
          <p className="text-white/25 text-sm mt-4">
            or call directly — 0XXX XXX XXX
          </p>
        </div>
      </motion.div>
    </section>
  );
}
