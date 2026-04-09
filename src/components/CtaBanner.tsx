"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function CtaBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="contact" className="py-32 md:py-40 px-6">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" as const }}
        style={{
          background: "#111111",
          borderColor: "rgba(201,169,110,0.15)",
        }}
        className="max-w-2xl mx-auto relative overflow-hidden border rounded-2xl p-16 text-center"
      >
        {/* Subtle gold glow */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at top, rgba(201,169,110,0.05) 0%, transparent 60%)",
          }}
        />

        <div className="relative z-10">
          <h2 style={{ color: "#F5F0E8" }} className="text-4xl font-medium">
            Ready to licence your next event?
          </h2>
          <p
            style={{ color: "rgba(255,255,255,0.35)" }}
            className="mt-4 mb-12"
          >
            Free consultation. No obligation. Just a conversation about what you
            need.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <a
              href="https://wa.me/61499777321"
              target="_blank"
              rel="noopener noreferrer"
              style={{ background: "#C9A96E", color: "#0D0D0D" }}
              className="min-w-[200px] justify-center px-10 py-4 rounded-lg font-medium inline-flex items-center hover:opacity-90 transition"
            >
              Book a free consult
            </a>
            <a
              href="tel:0499777321"
              style={{
                borderColor: "rgba(255,255,255,0.15)",
                color: "#F5F0E8",
              }}
              className="min-w-[200px] justify-center border px-10 py-4 rounded-lg inline-flex items-center hover:border-white/30 transition"
            >
              Call 0499 777 321
            </a>
          </div>
          <p
            style={{ color: "rgba(255,255,255,0.2)" }}
            className="text-sm mt-6"
          >
            or email{" "}
            <a
              href="mailto:sales@alcoholanywhere.com"
              className="underline underline-offset-2 hover:text-white/35 transition-colors"
            >
              sales@alcoholanywhere.com
            </a>
          </p>
        </div>
      </motion.div>
    </section>
  );
}
