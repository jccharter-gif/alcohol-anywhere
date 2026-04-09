"use client";

import { motion } from "framer-motion";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 20 } as const,
  animate: { opacity: 1, y: 0 } as const,
  transition: { duration: 0.7, ease: "easeOut" as const, delay: delay / 1000 },
});

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden px-6">
      {/* Subtle warm glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.04)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-2xl">
        <motion.p
          {...fade(0)}
          className="text-[#C9A96E] text-[11px] tracking-[3px] uppercase mb-6"
        >
          Victoria&apos;s only standalone event licence
        </motion.p>

        <motion.h1
          {...fade(150)}
          className="text-[#F5F0E8] text-5xl md:text-7xl font-medium leading-[1.1] tracking-tight"
        >
          Your event.
          <br />
          Licensed to serve.
        </motion.h1>

        <motion.p
          {...fade(300)}
          className="text-white/40 max-w-md mx-auto text-base leading-relaxed mt-6"
        >
          One of Victoria&apos;s rarest liquor licences. Professional bar
          setups. Experienced staff. Making Melbourne events unforgettable
          since&nbsp;1999.
        </motion.p>

        <motion.div
          {...fade(450)}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <a
            href="https://wa.me/61499777321"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-[#C9A96E] text-[#0D0D0D] px-8 py-4 rounded-lg font-medium text-sm hover:opacity-90 transition"
          >
            Book a free consult
          </a>
          <a
            href="#services"
            className="inline-flex items-center border border-white/15 text-[#F5F0E8] px-8 py-4 rounded-lg text-sm hover:border-white/30 transition"
          >
            View services
          </a>
        </motion.div>

        <motion.p
          {...fade(600)}
          className="text-white/25 text-sm mt-5"
        >
          or call directly —{" "}
          <a href="tel:0499777321" className="hover:text-white/40 transition-colors">
            0499 777 321
          </a>
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 h-10 w-[1px] bg-[#C9A96E]/40 overflow-hidden rounded-full">
        <motion.div
          className="w-full h-3 bg-[#C9A96E] rounded-full"
          animate={{ y: [0, 28, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" as const }}
        />
      </div>
    </section>
  );
}
