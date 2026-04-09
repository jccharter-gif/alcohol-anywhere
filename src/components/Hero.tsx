"use client";

import { motion } from "framer-motion";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: "easeOut" as const, delay: delay / 1000 },
});

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden px-6">
      {/* Subtle warm glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.03)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-2xl">
        <motion.p
          {...fade(0)}
          className="text-gold text-[11px] tracking-[3px] uppercase mb-6"
        >
          Melbourne&apos;s premier event licence specialist
        </motion.p>

        <motion.h1
          {...fade(200)}
          className="text-cream text-5xl md:text-7xl font-medium leading-[1.1] tracking-tight"
        >
          Your event.
          <br />
          Licensed to serve.
        </motion.h1>

        <motion.p
          {...fade(400)}
          className="text-white/40 max-w-md mx-auto text-base leading-relaxed mt-6"
        >
          Exclusive liquor licences, professional bar setups, and experienced
          staff — making Melbourne events unforgettable since 1999.
        </motion.p>

        <motion.div
          {...fade(600)}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <a
            href="#contact"
            className="inline-flex items-center bg-[#C9A96E] text-[#0D0D0D] px-8 py-3.5 rounded-lg font-medium cursor-pointer hover:opacity-90 transition"
          >
            Book a consult
          </a>
          <a
            href="#services"
            className="inline-flex items-center border border-white/15 text-[#F5F0E8] px-8 py-3.5 rounded-lg cursor-pointer hover:border-white/30 transition"
          >
            View services
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          className="w-[1px] h-10 bg-gold rounded-full"
          animate={{ opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </section>
  );
}
