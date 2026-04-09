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
  { target: 25, suffix: "+", label: "Years in the game" },
  { target: null, text: "1", label: "Rare standalone licence" },
  { target: 1000, suffix: "+", label: "Events delivered" },
  { target: null, text: "All VIC", label: "Melbourne to regional" },
];

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section
      ref={ref}
      style={{
        background: "#111111",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 py-14 px-6 md:px-0">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="text-center py-8 md:py-6 px-4 rounded-lg md:rounded-none"
            style={{
              borderRight:
                i < 3
                  ? "1px solid rgba(255,255,255,0.06)"
                  : "none",
              background:
                typeof window !== "undefined" && window.innerWidth < 768
                  ? "rgba(255,255,255,0.02)"
                  : "transparent",
            }}
          >
            <div style={{ color: "#C9A96E" }} className="text-4xl font-medium">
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
            <div
              style={{ color: "rgba(255,255,255,0.3)" }}
              className="text-xs uppercase tracking-wider mt-2"
            >
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
