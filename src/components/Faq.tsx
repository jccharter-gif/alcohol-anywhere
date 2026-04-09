"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "What exactly is a standalone liquor licence?",
    a: "It\u2019s a licence that allows the holder to authorise the sale of alcohol at any venue \u2014 even ones that don\u2019t have their own liquor licence. Ours is one of the oldest in Victoria with minimal conditions, making it incredibly flexible for any type of event.",
  },
  {
    q: "Can I sell alcohol at a venue that isn\u2019t licensed?",
    a: "Yes \u2014 that\u2019s exactly what we specialise in. Warehouses, private properties, parks, galleries, community halls. If you can host an event there, we can licence it for alcohol sales.",
  },
  {
    q: "What\u2019s included when I book?",
    a: "It depends on what you need. At minimum, you get the licence. Most clients also book our full bar setup \u2014 portable bar units, glassware, ice, and RSA-certified bartenders. We can also help with event planning and liquor supply.",
  },
  {
    q: "How far in advance do I need to book?",
    a: "The more notice the better, but we\u2019ve turned events around in as little as 48 hours. For larger events or peak season (Oct\u2013Jan), we recommend at least 2\u20134 weeks.",
  },
  {
    q: "Do you cover all of Victoria?",
    a: "Yes. Melbourne metro, Geelong, Ballarat, Bendigo, Mornington Peninsula, Yarra Valley \u2014 anywhere in Victoria.",
  },
  {
    q: "How much does it cost?",
    a: "Every event is different, so we quote based on your specific needs \u2014 guest count, venue, services required. Call or message for a free no-obligation quote.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          setOpen(!open);
        }}
        className="flex justify-between items-center py-7 w-full cursor-pointer"
      >
        <span
          style={{ color: open ? "#F5F0E8" : "rgba(245,240,232,0.8)" }}
          className="text-lg font-medium text-left pr-4 transition-colors"
        >
          {q}
        </span>
        <span style={{ color: "#C9A96E" }} className="shrink-0">
          {open ? <Minus size={20} /> : <Plus size={20} />}
        </span>
      </a>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" as const }}
            className="overflow-hidden"
          >
            <p
              style={{ color: "rgba(255,255,255,0.4)", lineHeight: "1.8" }}
              className="text-sm pt-3 pb-7"
            >
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Faq() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-32 md:py-40 px-6">
      <div ref={ref} className="max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ color: "#C9A96E" }}
          className="text-[11px] tracking-[3px] uppercase mb-3"
        >
          Common questions
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ color: "#F5F0E8" }}
          className="text-3xl font-medium mb-20"
        >
          Everything you need to know
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {faqs.map((faq) => (
            <FaqItem key={faq.q} q={faq.q} a={faq.a} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
