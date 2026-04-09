"use client";

import { motion } from "framer-motion";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 20 } as const,
  animate: { opacity: 1, y: 0 } as const,
  transition: { duration: 0.7, ease: "easeOut" as const, delay: delay / 1000 },
});

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden px-6 pb-32">
      {/* Subtle warm glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(201,169,110,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-2xl">
        <motion.p
          {...fade(0)}
          style={{ color: "#C9A96E" }}
          className="text-[11px] tracking-[3px] uppercase mb-5"
        >
          Victoria&apos;s only standalone event licence
        </motion.p>

        {/* Gold divider between eyebrow and headline */}
        <motion.div
          {...fade(75)}
          style={{ background: "#C9A96E" }}
          className="w-16 h-[1px] mx-auto mb-8"
        />

        <motion.h1
          {...fade(150)}
          style={{ color: "#F5F0E8", letterSpacing: "-0.02em" }}
          className="text-5xl md:text-7xl font-medium leading-[1.1]"
        >
          Your event.
          <br />
          Licensed to serve.
        </motion.h1>

        <motion.p
          {...fade(300)}
          style={{ color: "rgba(255,255,255,0.4)" }}
          className="max-w-md mx-auto text-base leading-relaxed mt-8"
        >
          One of Victoria&apos;s rarest liquor licences. Professional bar
          setups. Experienced staff. Making Melbourne events unforgettable
          since&nbsp;1999.
        </motion.p>

        <motion.div
          {...fade(450)}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-10"
        >
          <a
            href="https://wa.me/61499777321"
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: "#C9A96E", color: "#0D0D0D" }}
            className="min-w-[180px] justify-center px-8 py-4 rounded-lg font-medium text-sm inline-flex items-center hover:opacity-90 transition"
          >
            Book a free consult
          </a>
          <a
            href="#services"
            style={{ borderColor: "rgba(255,255,255,0.15)", color: "#F5F0E8" }}
            className="min-w-[180px] justify-center border px-8 py-4 rounded-lg text-sm inline-flex items-center hover:border-white/30 transition"
          >
            View services
          </a>
        </motion.div>

        <motion.p
          {...fade(600)}
          style={{ color: "rgba(255,255,255,0.25)" }}
          className="text-sm mt-6"
        >
          or call directly —{" "}
          <a href="tel:0499777321" className="hover:text-white/40 transition-colors">
            0499 777 321
          </a>
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 h-10 w-[1px] overflow-hidden rounded-full"
        style={{ background: "rgba(201,169,110,0.4)" }}
      >
        <motion.div
          className="w-full h-3 rounded-full"
          style={{ background: "#C9A96E" }}
          animate={{ y: [0, 28, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut" as const,
          }}
        />
      </div>
    </section>
  );
}
