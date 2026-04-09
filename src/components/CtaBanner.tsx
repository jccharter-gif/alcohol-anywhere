"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function CtaBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="contact" className="py-24 px-6">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" as const }}
        className="max-w-2xl mx-auto relative overflow-hidden bg-[#111111] border border-[#C9A96E]/15 rounded-2xl p-14 text-center"
      >
        {/* Subtle gold glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,169,110,0.05)_0%,transparent_60%)] rounded-2xl pointer-events-none" />

        <div className="relative z-10">
          <h2 className="text-[#F5F0E8] text-3xl font-medium">
            Ready to licence your next event?
          </h2>
          <p className="text-white/35 mt-3 mb-10">
            Free consultation. No obligation. Just a conversation about what you
            need.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/61499777321"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-[#C9A96E] text-[#0D0D0D] px-10 py-4 rounded-lg font-medium hover:opacity-90 transition"
            >
              Book a free consult
            </a>
            <a
              href="tel:0499777321"
              className="inline-flex items-center border border-white/15 text-[#F5F0E8] px-10 py-4 rounded-lg hover:border-white/30 transition"
            >
              Call 0499 777 321
            </a>
          </div>
          <p className="text-white/20 text-sm mt-5">
            or email{" "}
            <a
              href="mailto:sales@alcoholanywhere.com"
              className="hover:text-white/35 transition-colors underline underline-offset-2"
            >
              sales@alcoholanywhere.com
            </a>
          </p>
        </div>
      </motion.div>
    </section>
  );
}
