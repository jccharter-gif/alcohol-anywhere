"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-24 px-6">
      <div
        ref={ref}
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
      >
        {/* Photo placeholder */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
          className="aspect-[4/5] w-full bg-white/[0.03] rounded-2xl border border-white/[0.06] flex items-center justify-center"
        >
          <span className="text-white/10 text-xs tracking-widest uppercase">Photo</span>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" as const }}
        >
          <p className="text-gold text-[11px] tracking-[3px] uppercase mb-3">
            About Hristo
          </p>
          <h2 className="text-cream text-3xl md:text-4xl font-medium leading-tight mb-6">
            25 years making Melbourne the party capital
          </h2>
          <p className="text-white/45 leading-relaxed text-base">
            I&apos;m Hristo Matovski, founder of Alcohol Anywhere. Since 1999,
            I&apos;ve held one of Victoria&apos;s rarest and most versatile
            liquor licences. What started as a passion for events became a
            mission — to give every venue, every host, and every celebration the
            freedom to serve.
          </p>
          <p className="text-white/45 leading-relaxed text-base mt-4">
            From warehouse parties to weddings, corporate functions to festivals
            — if you need a licence and a bar, I&apos;m your call.
          </p>
          <a
            href="#contact"
            className="inline-block text-gold text-sm font-medium mt-6 hover:tracking-wide transition-all"
          >
            Learn more about me →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
