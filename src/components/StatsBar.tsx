"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function AnimatedNumber({
  target,
  suffix,
  inView,
}: {
  target: number;
  suffix: string;
  inView: boolean;
}) {
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;

    const duration = 1500;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        setValue(target);
        clearInterval(interval);
      } else {
        setValue(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(interval);
  }, [inView, target]);

  return (
    <span>
      {value}
      {value === target ? suffix : ""}
    </span>
  );
}

const stats = [
  { target: 25, suffix: "+", label: "Years experience" },
  { target: 1000, suffix: "+", label: "Events licensed" },
  { target: null, text: "All VIC", label: "Melbourne & regional" },
];

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="bg-[#111111] border-y border-white/5">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 py-10">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className={`text-center py-6 md:py-0 ${
              i < 2 ? "border-b md:border-b-0 md:border-r border-white/10" : ""
            }`}
          >
            <div className="text-gold text-4xl font-medium">
              {s.target !== null ? (
                <AnimatedNumber
                  target={s.target}
                  suffix={s.suffix!}
                  inView={inView}
                />
              ) : (
                s.text
              )}
            </div>
            <div className="text-white/35 text-xs uppercase tracking-wide mt-1">
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
