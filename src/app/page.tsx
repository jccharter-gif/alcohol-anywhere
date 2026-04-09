"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

/* ───────────────────────── DATA ───────────────────────── */

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
];

const STATS = [
  { value: "25+", label: "Years in the game" },
  { value: "1", label: "Rare standalone licence" },
  { value: "1000+", label: "Events delivered" },
  { value: "All VIC", label: "Melbourne to regional" },
];

const SERVICES = [
  {
    title: "The licence",
    body: "We hold a rare standalone liquor licence with minimal conditions — one of the oldest in Victoria. It lets you legally sell alcohol at venues that don\u2019t have their own licence. Warehouses, private properties, parks, galleries — if you can host there, we can licence it.",
    img: "/images/bar-setup.jpg",
  },
  {
    title: "The bar",
    body: "Full mobile bar setups tailored to your event. From sleek portable units to premium glassware, we bring everything needed to run a proper bar — not a fold-out table with plastic cups.",
    img: "/images/bottles.jpg",
  },
  {
    title: "The crew",
    body: "RSA-certified bartenders who know service, not just pouring. Professional, presentable, and experienced across weddings, corporate functions, festivals, and private parties.",
    img: "/images/bartender.jpg",
  },
];

const EVENT_TYPES = [
  { title: "Weddings", desc: "Elegant bar service for your big day" },
  { title: "Corporate", desc: "Impress clients and reward teams" },
  { title: "Festivals", desc: "High-volume, fast service for large crowds" },
  { title: "Private parties", desc: "Birthdays, engagements, milestones" },
  { title: "Warehouse events", desc: "Unlicensed venues, fully sorted" },
  { title: "Charity galas", desc: "Professional service for fundraisers" },
  { title: "Cultural events", desc: "Community celebrations done right" },
  { title: "Pop-ups", desc: "Temporary bars for any occasion" },
];

const STEPS = [
  {
    num: "1",
    title: "Tell us about your event",
    desc: "Call or message with your date, venue, and guest count. We\u2019ll figure out exactly what you need.",
  },
  {
    num: "2",
    title: "We handle the paperwork",
    desc: "Licence applications, compliance, approvals — all sorted by us. You don\u2019t touch a form.",
  },
  {
    num: "3",
    title: "We show up and pour",
    desc: "Bar arrives, staff set up, drinks flow. You enjoy your event.",
  },
];

const FAQS = [
  {
    q: "What exactly is a standalone liquor licence?",
    a: "It\u2019s a licence that allows the holder to authorise the sale of alcohol at any venue — even ones that don\u2019t have their own liquor licence. Ours is one of the oldest in Victoria with minimal conditions, making it incredibly flexible for any type of event.",
  },
  {
    q: "Can I sell alcohol at a venue that isn\u2019t licensed?",
    a: "Yes — that\u2019s exactly what we specialise in. Warehouses, private properties, parks, galleries, community halls. If you can host an event there, we can licence it for alcohol sales.",
  },
  {
    q: "What\u2019s included when I book?",
    a: "It depends on what you need. At minimum, you get the licence. Most clients also book our full bar setup — portable bar units, glassware, ice, and RSA-certified bartenders. We can also help with event planning and liquor supply.",
  },
  {
    q: "How far in advance do I need to book?",
    a: "The more notice the better, but we\u2019ve turned events around in as little as 48 hours. For larger events or peak season (Oct\u2013Jan), we recommend at least 2\u20134 weeks.",
  },
  {
    q: "Do you cover all of Victoria?",
    a: "Yes. Melbourne metro, Geelong, Ballarat, Bendigo, Mornington Peninsula, Yarra Valley — anywhere in Victoria.",
  },
  {
    q: "How much does it cost?",
    a: "Every event is different, so we quote based on your specific needs — guest count, venue, services required. Call or message for a free no-obligation quote.",
  },
];

const FOOTER_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

/* ───────────────────── SHARED STYLES ──────────────────── */

const eyebrowStyle: React.CSSProperties = {
  color: "#C9A96E",
  fontSize: 11,
  letterSpacing: 3,
  textTransform: "uppercase",
  marginBottom: 16,
};

const headingStyle = (size?: string): React.CSSProperties => ({
  color: "#F5F0E8",
  fontSize: size || "clamp(28px, 4vw, 48px)",
  fontWeight: 500,
  marginBottom: 24,
  lineHeight: 1.2,
});

const bodyStyle: React.CSSProperties = {
  color: "rgba(255,255,255,0.4)",
  fontSize: 16,
  lineHeight: 1.7,
};

const goldBar: React.CSSProperties = {
  width: 32,
  height: 2,
  background: "#C9A96E",
  borderRadius: 2,
  marginBottom: 28,
};

const primaryBtn: React.CSSProperties = {
  background: "#C9A96E",
  color: "#0D0D0D",
  padding: "16px 36px",
  borderRadius: 10,
  fontWeight: 500,
  fontSize: 14,
  textDecoration: "none",
  minWidth: 200,
  textAlign: "center",
  display: "inline-flex",
  justifyContent: "center",
  alignItems: "center",
};

const secondaryBtn: React.CSSProperties = {
  background: "transparent",
  border: "1px solid rgba(255,255,255,0.15)",
  color: "#F5F0E8",
  padding: "16px 36px",
  borderRadius: 10,
  fontSize: 14,
  textDecoration: "none",
  minWidth: 200,
  textAlign: "center",
  display: "inline-flex",
  justifyContent: "center",
  alignItems: "center",
};

/* ───────────────────── HELPERS ─────────────────────────── */

function scrollTo(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) {
    const y = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: y, behavior: "smooth" });
  }
}

function useScrolled(threshold = 50) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [threshold]);
  return scrolled;
}

function FadeIn({
  children,
  delay = 0,
  className,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: "easeOut" as const }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/* ───────────────── FAQ ITEM COMPONENT ─────────────────── */

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
      <div
        onClick={() => setOpen(!open)}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          cursor: "pointer",
          padding: "28px 0",
        }}
      >
        <span
          style={{
            color: open ? "#F5F0E8" : "rgba(245,240,232,0.8)",
            fontSize: 18,
            fontWeight: 500,
            paddingRight: 16,
            transition: "color 0.2s",
          }}
        >
          {q}
        </span>
        <span style={{ color: "#C9A96E", fontSize: 24, flexShrink: 0 }}>
          {open ? "\u2212" : "+"}
        </span>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" as const }}
            style={{ overflow: "hidden" }}
          >
            <p
              style={{
                color: "rgba(255,255,255,0.4)",
                fontSize: 14,
                lineHeight: 1.8,
                paddingTop: 12,
                paddingBottom: 28,
              }}
            >
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ═══════════════════════ MAIN PAGE ═══════════════════════ */

export default function Home() {
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      {/* ─── RESPONSIVE STYLES ─── */}
      <style>{`
        .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
        .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        .grid-2-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
        .about-flex { display: flex; gap: 80px; align-items: center; flex-wrap: wrap; }
        .steps-wrapper { display: flex; justify-content: center; gap: 60px; flex-wrap: wrap; align-items: flex-start; position: relative; }
        .nav-links { display: flex; gap: 32px; align-items: center; }
        .hamburger { display: none; cursor: pointer; }
        @media (max-width: 768px) {
          .grid-4 { grid-template-columns: repeat(2, 1fr); }
          .grid-3 { grid-template-columns: 1fr; }
          .grid-2-4 { grid-template-columns: repeat(2, 1fr); }
          .about-flex { flex-direction: column; gap: 48px; }
          .steps-wrapper { flex-direction: column; align-items: center; gap: 48px; }
          .nav-links { display: none; }
          .hamburger { display: block; }
        }
        .gallery-scroll::-webkit-scrollbar { display: none; }
        .gallery-scroll { scrollbar-width: none; }
      `}</style>

      {/* ═══════════════════ NAVBAR ═══════════════════ */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: "20px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          transition: "all 0.3s",
          background: scrolled ? "rgba(0,0,0,0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
        }}
      >
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          style={{
            color: "#F5F0E8",
            fontSize: 14,
            fontWeight: 500,
            letterSpacing: 2,
            textTransform: "uppercase",
            textDecoration: "none",
          }}
        >
          Alcohol Anywhere
        </a>

        <div className="nav-links">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(l.href);
              }}
              style={{
                color: "rgba(255,255,255,0.4)",
                fontSize: 13,
                textDecoration: "none",
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#contact");
            }}
            style={{
              color: "#C9A96E",
              fontSize: 13,
              border: "1px solid rgba(201,169,110,0.3)",
              padding: "8px 20px",
              borderRadius: 50,
              textDecoration: "none",
            }}
          >
            Get a quote
          </a>
        </div>

        {/* Hamburger */}
        <div
          className="hamburger"
          onClick={() => setMenuOpen(true)}
          style={{ display: undefined }}
        >
          <div style={{ width: 22, height: 2, background: "#F5F0E8", marginBottom: 5, borderRadius: 1 }} />
          <div style={{ width: 22, height: 2, background: "#F5F0E8", marginBottom: 5, borderRadius: 1 }} />
          <div style={{ width: 22, height: 2, background: "#F5F0E8", borderRadius: 1 }} />
        </div>
      </nav>

      {/* Mobile overlay */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 60,
            background: "rgba(0,0,0,0.95)",
            backdropFilter: "blur(20px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            onClick={() => setMenuOpen(false)}
            style={{
              position: "absolute",
              top: 20,
              right: 24,
              color: "#F5F0E8",
              fontSize: 28,
              cursor: "pointer",
            }}
          >
            ✕
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault();
                  setMenuOpen(false);
                  setTimeout(() => scrollTo(l.href), 100);
                }}
                style={{ color: "#F5F0E8", fontSize: 24, textDecoration: "none" }}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                setTimeout(() => scrollTo("#contact"), 100);
              }}
              style={{
                color: "#C9A96E",
                fontSize: 24,
                textDecoration: "none",
                border: "1px solid rgba(201,169,110,0.3)",
                padding: "12px 32px",
                borderRadius: 50,
              }}
            >
              Get a quote
            </a>
          </div>
        </div>
      )}

      <main>
        {/* ═══════════════════ HERO ═══════════════════ */}
        <section
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "0 24px 80px",
            position: "relative",
          }}
        >
          {/* Hero background image */}
          <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
            <img
              src="/images/hero-bar.jpg"
              alt=""
              style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.15 }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to bottom, rgba(13,13,13,0.4) 0%, rgba(13,13,13,0.95) 80%, #0D0D0D 100%)",
              }}
            />
          </div>

          <div style={{ position: "relative", zIndex: 1 }}>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" as const }}
              style={{
                color: "#C9A96E",
                fontSize: 11,
                letterSpacing: 3,
                textTransform: "uppercase",
                marginBottom: 24,
              }}
            >
              Victoria&apos;s only standalone event licence
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              style={{ width: 48, height: 1, background: "#C9A96E", margin: "0 auto 32px" }}
            />

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" as const }}
              style={{
                color: "#F5F0E8",
                fontSize: "clamp(36px, 6vw, 72px)",
                fontWeight: 500,
                lineHeight: 1.08,
                letterSpacing: -0.5,
                margin: 0,
              }}
            >
              Your event.
              <br />
              Licensed to serve.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" as const }}
              style={{
                color: "rgba(255,255,255,0.4)",
                fontSize: 16,
                lineHeight: 1.7,
                maxWidth: 480,
                margin: "28px auto 0",
              }}
            >
              One of Victoria&apos;s rarest liquor licences. Professional bar
              setups. Experienced staff. Making Melbourne events unforgettable
              since&nbsp;1999.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: "easeOut" as const }}
              style={{
                display: "flex",
                gap: 20,
                marginTop: 48,
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <a
                href="https://wa.me/61499777321"
                target="_blank"
                rel="noopener noreferrer"
                style={primaryBtn}
              >
                Book a free consult
              </a>
              <a href="#services" style={secondaryBtn}>
                View services
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              style={{ color: "rgba(255,255,255,0.2)", fontSize: 13, marginTop: 24 }}
            >
              or call directly —{" "}
              <a href="tel:0499777321" style={{ color: "inherit", textDecoration: "none" }}>
                0499 777 321
              </a>
            </motion.p>
          </div>
        </section>

        {/* ═══════════════════ STATS ══════════════════ */}
        <section
          style={{
            background: "#111111",
            borderTop: "1px solid rgba(255,255,255,0.06)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div className="grid-4" style={{ maxWidth: 1152, margin: "0 auto" }}>
            {STATS.map((s, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div
                  style={{
                    padding: "56px 24px",
                    textAlign: "center",
                    borderRight: i < 3 ? "1px solid rgba(255,255,255,0.06)" : "none",
                  }}
                >
                  <div style={{ color: "#C9A96E", fontSize: 40, fontWeight: 500, marginBottom: 8 }}>
                    {s.value}
                  </div>
                  <div
                    style={{
                      color: "rgba(255,255,255,0.3)",
                      fontSize: 11,
                      textTransform: "uppercase",
                      letterSpacing: 2,
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ═══════════════════ SERVICES ═══════════════ */}
        <section id="services" style={{ padding: "160px 24px", maxWidth: 1152, margin: "0 auto" }}>
          <FadeIn>
            <p style={eyebrowStyle}>What we bring to your event</p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 style={headingStyle()}>Licence. Bar. Staff. Sorted.</h2>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p style={{ ...bodyStyle, maxWidth: 640, marginBottom: 80 }}>
              Most event bar companies just pour drinks. We start where nobody
              else can — with the licence itself. Alcohol Anywhere holds one of
              Victoria&apos;s oldest standalone liquor licences, meaning we can
              legally authorise alcohol sales at any venue, even those without
              their own licence. Then we bring the bar, the staff, and the
              experience.
            </p>
          </FadeIn>

          <div className="grid-3">
            {SERVICES.map((s, i) => (
              <FadeIn key={i} delay={0.2 + i * 0.1}>
                <div
                  style={{
                    background: "#111111",
                    border: "1px solid rgba(255,255,255,0.06)",
                    borderRadius: 16,
                    position: "relative",
                    overflow: "hidden",
                    transition: "all 0.3s",
                  }}
                >
                  {/* Card top image */}
                  <div style={{ position: "relative", height: 160, overflow: "hidden" }}>
                    <img
                      src={s.img}
                      alt={s.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.4 }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: 60,
                        background: "linear-gradient(to top, #111111, transparent)",
                      }}
                    />
                  </div>
                  <div style={{ padding: 40 }}>
                    <div style={goldBar} />
                    <h3 style={{ color: "#F5F0E8", fontSize: 20, fontWeight: 500, marginBottom: 16 }}>
                      {s.title}
                    </h3>
                    <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, lineHeight: 1.8 }}>
                      {s.body}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ═════════════════ PREMIUM SELECTIONS ════════ */}
        <section style={{ padding: "120px 24px", maxWidth: 1152, margin: "0 auto" }}>
          <FadeIn>
            <p style={eyebrowStyle}>What we pour</p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 style={{ ...headingStyle(), marginBottom: 20 }}>Only the good stuff</h2>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p style={{ ...bodyStyle, maxWidth: 560, marginBottom: 60 }}>
              From Clase Azul and Don Julio to Veuve Clicquot and Hennessy — we
              stock premium spirits, champagnes, wines, and beers. Your guests
              won&apos;t be drinking house.
            </p>
          </FadeIn>
          <div className="grid-3" style={{ gap: 20 }}>
            {[
              { img: "/images/whiskey.jpg", label: "Spirits" },
              { img: "/images/champagne.jpg", label: "Champagne & wine" },
              { img: "/images/cocktail-2.jpg", label: "Signature cocktails" },
            ].map((item, i) => (
              <FadeIn key={i} delay={0.2 + i * 0.1}>
                <div
                  style={{
                    aspectRatio: "3/4",
                    borderRadius: 16,
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  <img
                    src={item.img}
                    alt={item.label}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: "50%",
                      background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)",
                    }}
                  />
                  <div style={{ position: "absolute", bottom: 24, left: 24 }}>
                    <span style={{ color: "#fff", fontSize: 16, fontWeight: 500 }}>
                      {item.label}
                    </span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ══════════════════ EVENT TYPES ═════════════ */}
        <section style={{ padding: "160px 24px", maxWidth: 1152, margin: "0 auto" }}>
          <FadeIn>
            <p style={eyebrowStyle}>Who we work with</p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2
              style={{
                color: "#F5F0E8",
                fontSize: "clamp(24px, 3.5vw, 40px)",
                fontWeight: 500,
                marginBottom: 80,
              }}
            >
              From warehouse raves to black-tie weddings
            </h2>
          </FadeIn>

          <div className="grid-2-4">
            {EVENT_TYPES.map((e, i) => (
              <FadeIn key={i} delay={0.12 + i * 0.05}>
                <div
                  style={{
                    background: "#111111",
                    border: "1px solid rgba(255,255,255,0.06)",
                    borderRadius: 12,
                    padding: 32,
                    transition: "all 0.3s",
                  }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 2,
                      background: "#C9A96E",
                      borderRadius: 2,
                      marginBottom: 20,
                    }}
                  />
                  <h3 style={{ color: "#F5F0E8", fontSize: 16, fontWeight: 500, marginBottom: 8 }}>
                    {e.title}
                  </h3>
                  <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, lineHeight: 1.6 }}>
                    {e.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ═════════════════ HOW IT WORKS ═════════════ */}
        <section style={{ padding: "160px 24px", maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <FadeIn>
            <p style={eyebrowStyle}>How it works</p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 style={{ ...headingStyle("clamp(24px, 3.5vw, 40px)"), marginBottom: 80 }}>
              Three steps. Zero stress.
            </h2>
          </FadeIn>

          <div className="steps-wrapper">
            {/* Connecting line — desktop */}
            <div
              style={{
                position: "absolute",
                top: 32,
                left: "calc(16.67% + 32px)",
                right: "calc(16.67% + 32px)",
                borderTop: "2px dashed rgba(201,169,110,0.3)",
                pointerEvents: "none",
              }}
              className="nav-links"
            />

            {STEPS.map((s, i) => (
              <FadeIn
                key={i}
                delay={0.15 + i * 0.12}
                style={{ flex: 1, minWidth: 220, textAlign: "center" }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    border: "2px solid #C9A96E",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#C9A96E",
                    fontSize: 20,
                    fontWeight: 500,
                    margin: "0 auto 24px",
                    background: "#0D0D0D",
                    position: "relative",
                    zIndex: 2,
                  }}
                >
                  {s.num}
                </div>
                <h3 style={{ color: "#F5F0E8", fontSize: 20, fontWeight: 500, marginBottom: 12 }}>
                  {s.title}
                </h3>
                <p
                  style={{
                    color: "rgba(255,255,255,0.4)",
                    fontSize: 14,
                    lineHeight: 1.7,
                    maxWidth: 260,
                    margin: "0 auto",
                  }}
                >
                  {s.desc}
                </p>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ═══════════════════ ABOUT ══════════════════ */}
        <section id="about" style={{ padding: "160px 24px", maxWidth: 1152, margin: "0 auto" }}>
          <div className="about-flex">
            {/* Photo placeholder */}
            <FadeIn style={{ flex: 1, minWidth: 300 }}>
              <div
                style={{
                  aspectRatio: "4/5",
                  width: "100%",
                  borderRadius: 20,
                  overflow: "hidden",
                  border: "1px solid rgba(201,169,110,0.15)",
                }}
              >
                <img
                  src="/images/bartender.jpg"
                  alt="Bartender at work"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </FadeIn>

            {/* Content */}
            <FadeIn delay={0.15} style={{ flex: 1, minWidth: 300 }}>
              <p style={eyebrowStyle}>Meet Hristo</p>
              <div
                style={{
                  width: 48,
                  height: 2,
                  background: "#C9A96E",
                  borderRadius: 2,
                  marginBottom: 32,
                }}
              />
              <h2
                style={{
                  color: "#F5F0E8",
                  fontSize: "clamp(24px, 3vw, 40px)",
                  fontWeight: 500,
                  lineHeight: 1.2,
                  marginBottom: 32,
                }}
              >
                25 years. One mission. Make Melbourne the party capital.
              </h2>
              <p style={{ color: "rgba(255,255,255,0.4)", lineHeight: 1.8, marginBottom: 24 }}>
                I&apos;m Hristo Matovski. In 1999, I acquired one of
                Victoria&apos;s rarest standalone liquor licences — and I&apos;ve
                been putting it to work ever since. Over 25 years, I&apos;ve
                helped thousands of event hosts do something most people
                don&apos;t even know is possible: legally sell alcohol at any
                venue in Victoria, even ones without their own licence.
              </p>
              <p style={{ color: "rgba(255,255,255,0.4)", lineHeight: 1.8, marginBottom: 24 }}>
                From underground warehouse parties to waterfront weddings,
                corporate launches to community festivals — I&apos;ve seen and
                served it all. I don&apos;t just hand over a piece of paper. I
                bring the bar, the crew, and decades of experience making sure
                your event runs without a hitch.
              </p>
              <p style={{ color: "rgba(255,255,255,0.5)", fontWeight: 500, lineHeight: 1.8 }}>
                This isn&apos;t a franchise. It&apos;s not a chain. It&apos;s me,
                my licence, and a crew I trust. When you call Alcohol Anywhere,
                you get Hristo.
              </p>
              <a
                href="#contact"
                style={{
                  color: "#C9A96E",
                  fontSize: 14,
                  fontWeight: 500,
                  marginTop: 32,
                  textDecoration: "none",
                  display: "inline-block",
                }}
              >
                Get in touch &rarr;
              </a>
            </FadeIn>
          </div>
        </section>

        {/* ════════════════ TESTIMONIAL ═══════════════ */}
        <section style={{ padding: "160px 24px", textAlign: "center", maxWidth: 720, margin: "0 auto" }}>
          <FadeIn>
            <div
              style={{
                color: "rgba(201,169,110,0.2)",
                fontSize: 96,
                lineHeight: 1,
                marginBottom: 24,
                fontFamily: "serif",
              }}
            >
              &ldquo;
            </div>
            <blockquote
              style={{
                color: "#F5F0E8",
                fontSize: "clamp(18px, 2.5vw, 28px)",
                fontStyle: "italic",
                fontFamily: "serif",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              Hristo sorted our licence in 48 hours and had the bar set up before
              we&apos;d even finished decorating. Absolute legend.
            </blockquote>
            <p style={{ color: "rgba(255,255,255,0.25)", fontSize: 14, marginTop: 32 }}>
              — Sarah &amp; James, Warehouse Wedding, Collingwood
            </p>
          </FadeIn>
        </section>

        {/* ═══════════════════ GALLERY ════════════════ */}
        <section id="gallery" style={{ padding: "160px 24px" }}>
          <div style={{ maxWidth: 1152, margin: "0 auto" }}>
            <FadeIn>
              <p style={eyebrowStyle}>Past events</p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2 style={{ ...headingStyle(), marginBottom: 60 }}>
                Every event tells a story
              </h2>
            </FadeIn>
          </div>
          <FadeIn delay={0.2}>
            <div
              className="gallery-scroll"
              style={{
                display: "flex",
                gap: 16,
                overflowX: "auto",
                paddingBottom: 20,
                paddingLeft: "max(24px, calc((100vw - 1152px) / 2))",
                paddingRight: 24,
              }}
            >
              {[
                { img: "/images/cocktail-1.jpg", title: "Signature cocktails", sub: "Crafted for the occasion" },
                { img: "/images/bar-setup.jpg", title: "Premium bar setup", sub: "Sleek, professional, ready to serve" },
                { img: "/images/event-1.jpg", title: "Private celebrations", sub: "Birthdays, milestones, memories" },
                { img: "/images/event-2.jpg", title: "Corporate events", sub: "Impressing clients since 1999" },
                { img: "/images/bottles.jpg", title: "Top-shelf selections", sub: "Only the best makes our bar" },
                { img: "/images/event-3.jpg", title: "Festival bars", sub: "High volume, high energy" },
              ].map((card, i) => (
                <div
                  key={i}
                  style={{
                    flexShrink: 0,
                    width: 340,
                    height: 420,
                    borderRadius: 16,
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  <img
                    src={card.img}
                    alt={card.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: "50%",
                      background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-end",
                      padding: 24,
                    }}
                  >
                    <span style={{ color: "#fff", fontSize: 14, fontWeight: 500 }}>
                      {card.title}
                    </span>
                    <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, marginTop: 4 }}>
                      {card.sub}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </section>

        {/* ═══════════════════ FAQ ════════════════════ */}
        <section style={{ padding: "160px 24px", maxWidth: 720, margin: "0 auto" }}>
          <FadeIn>
            <p style={eyebrowStyle}>Common questions</p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 style={{ ...headingStyle("clamp(24px, 3vw, 36px)"), marginBottom: 80 }}>
              Everything you need to know
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div>
              {FAQS.map((faq) => (
                <FaqItem key={faq.q} q={faq.q} a={faq.a} />
              ))}
            </div>
          </FadeIn>
        </section>

        {/* ═══════════════════ CTA ════════════════════ */}
        <section id="contact" style={{ padding: "160px 24px" }}>
          <FadeIn>
            <div
              style={{
                maxWidth: 640,
                margin: "0 auto",
                background: "#111111",
                border: "1px solid rgba(201,169,110,0.15)",
                borderRadius: 20,
                padding: 64,
                textAlign: "center",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Gold glow */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "radial-gradient(ellipse at top, rgba(201,169,110,0.05) 0%, transparent 60%)",
                  borderRadius: 20,
                  pointerEvents: "none",
                }}
              />

              <div style={{ position: "relative", zIndex: 1 }}>
                <h2 style={{ color: "#F5F0E8", fontSize: 32, fontWeight: 500 }}>
                  Ready to licence your next event?
                </h2>
                <p style={{ color: "rgba(255,255,255,0.35)", marginTop: 12, marginBottom: 48 }}>
                  Free consultation. No obligation. Just a conversation about
                  what you need.
                </p>
                <div
                  style={{
                    display: "flex",
                    gap: 20,
                    justifyContent: "center",
                    flexWrap: "wrap",
                  }}
                >
                  <a
                    href="https://wa.me/61499777321"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={primaryBtn}
                  >
                    Book a free consult
                  </a>
                  <a href="tel:0499777321" style={secondaryBtn}>
                    Call 0499 777 321
                  </a>
                </div>
                <p style={{ color: "rgba(255,255,255,0.2)", fontSize: 13, marginTop: 20 }}>
                  or email{" "}
                  <a
                    href="mailto:sales@alcoholanywhere.com"
                    style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: 3 }}
                  >
                    sales@alcoholanywhere.com
                  </a>
                </p>
              </div>
            </div>
          </FadeIn>
        </section>
      </main>

      {/* ═══════════════════ FOOTER ═══════════════════ */}
      <footer
        style={{
          background: "#111111",
          borderTop: "1px solid rgba(255,255,255,0.04)",
          padding: "64px 24px",
        }}
      >
        <div style={{ maxWidth: 1152, margin: "0 auto" }}>
          {/* Top row */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 40,
            }}
          >
            {/* Left */}
            <div>
              <div
                style={{
                  color: "rgba(245,240,232,0.4)",
                  fontSize: 14,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                }}
              >
                Alcohol Anywhere
              </div>
              <div style={{ color: "rgba(255,255,255,0.2)", fontSize: 12, marginTop: 8 }}>
                Event liquor licences for all of Victoria
              </div>
            </div>

            {/* Centre */}
            <div style={{ display: "flex", gap: 32, alignItems: "center", flexWrap: "wrap" }}>
              {FOOTER_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  style={{ color: "rgba(255,255,255,0.25)", fontSize: 12, textDecoration: "none" }}
                >
                  {l.label}
                </a>
              ))}
            </div>

            {/* Right */}
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <a
                href="tel:0499777321"
                style={{ color: "rgba(255,255,255,0.25)", fontSize: 12, textDecoration: "none" }}
              >
                0499 777 321
              </a>
              <a
                href="mailto:sales@alcoholanywhere.com"
                style={{ color: "rgba(255,255,255,0.25)", fontSize: 12, textDecoration: "none" }}
              >
                sales@alcoholanywhere.com
              </a>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: 1, background: "rgba(255,255,255,0.04)", margin: "40px 0" }} />

          {/* Bottom row */}
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
            <span style={{ color: "rgba(255,255,255,0.15)", fontSize: 11 }}>
              &copy; 2026 Alcohol Anywhere. All rights reserved.
            </span>
            <span style={{ color: "rgba(255,255,255,0.15)", fontSize: 11 }}>
              Melbourne, Victoria
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
