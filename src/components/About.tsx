"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-28 px-6">
      <div
        ref={ref}
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
      >
        {/* Photo placeholder */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
          className="aspect-[4/5] w-full bg-white/[0.03] rounded-2xl border border-white/[0.05] flex items-center justify-center"
        >
          <span className="text-white/[0.08] text-xs tracking-[4px] uppercase">
            Photo
          </span>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" as const }}
        >
          <p className="text-[#C9A96E] text-[11px] tracking-[3px] uppercase mb-3">
            Meet Hristo
          </p>
          <h2 className="text-[#F5F0E8] text-3xl md:text-4xl font-medium leading-tight mb-6">
            25 years. One mission. Make Melbourne the party capital.
          </h2>
          <p className="text-white/40 leading-relaxed text-base">
            I&apos;m Hristo Matovski. In 1999, I acquired one of Victoria&apos;s
            rarest standalone liquor licences — and I&apos;ve been putting it to
            work ever since. Over 25 years, I&apos;ve helped thousands of event
            hosts do something most people don&apos;t even know is possible:
            legally sell alcohol at any venue in Victoria, even ones without
            their own licence.
          </p>
          <p className="text-white/40 leading-relaxed text-base mt-4">
            From underground warehouse parties to waterfront weddings, corporate
            launches to community festivals — I&apos;ve seen and served it all.
            I don&apos;t just hand over a piece of paper. I bring the bar, the
            crew, and decades of experience making sure your event runs without a
            hitch.
          </p>
          <p className="text-white/45 leading-relaxed text-base mt-4 font-medium">
            This isn&apos;t a franchise. It&apos;s not a chain. It&apos;s me, my
            licence, and a crew I trust. When you call Alcohol Anywhere, you get
            Hristo.
          </p>
          <a
            href="#contact"
            className="inline-block text-[#C9A96E] text-sm font-medium mt-8 hover:tracking-wider transition-all"
          >
            Get in touch &rarr;
          </a>
        </motion.div>
      </div>
    </section>
  );
}
