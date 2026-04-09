"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

/* ─── DATA ─── */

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
  { title: "The licence", body: "We hold a rare standalone liquor licence with minimal conditions \u2014 one of the oldest in Victoria. It lets you legally sell alcohol at venues that don\u2019t have their own licence. Warehouses, private properties, parks, galleries \u2014 if you can host there, we can licence it.", img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80" },
  { title: "The bar", body: "Full mobile bar setups tailored to your event. From sleek portable units to premium glassware, we bring everything needed to run a proper bar \u2014 not a fold-out table with plastic cups.", img: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=800&q=80" },
  { title: "The crew", body: "RSA-certified bartenders who know service, not just pouring. Professional, presentable, and experienced across weddings, corporate functions, festivals, and private parties.", img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80" },
];

const SELECTIONS = [
  { img: "/images/site-1.jpg", label: "Premium spirits" },
  { img: "/images/site-2.jpg", label: "Champagne & wine" },
  { img: "/images/cocktail-2.jpg", label: "Signature cocktails" },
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
  { num: "1", title: "Tell us about your event", desc: "Call or message with your date, venue, and guest count. We\u2019ll figure out exactly what you need." },
  { num: "2", title: "We handle the paperwork", desc: "Licence applications, compliance, approvals \u2014 all sorted by us. You don\u2019t touch a form." },
  { num: "3", title: "We show up and pour", desc: "Bar arrives, staff set up, drinks flow. You enjoy your event." },
];

const GALLERY_ITEMS = [
  { img: "/images/site-4.jpg", title: "Premium collection", sub: "Clase Azul & top-shelf spirits" },
  { img: "/images/site-3.jpg", title: "Champagne service", sub: "Cristal, Dom P\u00e9rignon & more" },
  { img: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&q=80", title: "Wedding celebrations", sub: "Elegant bar service for your day" },
  { img: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80", title: "Corporate events", sub: "Impressing clients since 1999" },
  { img: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=800&q=80", title: "Signature cocktails", sub: "Crafted for the occasion" },
  { img: "https://images.unsplash.com/photo-1575444758702-4a6b9222c016?w=800&q=80", title: "Festival bars", sub: "High volume, high energy" },
];

const FAQS = [
  { q: "What exactly is a standalone liquor licence?", a: "It\u2019s a licence that allows the holder to authorise the sale of alcohol at any venue \u2014 even ones that don\u2019t have their own liquor licence. Ours is one of the oldest in Victoria with minimal conditions, making it incredibly flexible for any type of event." },
  { q: "Can I sell alcohol at a venue that isn\u2019t licensed?", a: "Yes \u2014 that\u2019s exactly what we specialise in. Warehouses, private properties, parks, galleries, community halls. If you can host an event there, we can licence it for alcohol sales." },
  { q: "What\u2019s included when I book?", a: "It depends on what you need. At minimum, you get the licence. Most clients also book our full bar setup \u2014 portable bar units, glassware, ice, and RSA-certified bartenders. We can also help with event planning and liquor supply." },
  { q: "How far in advance do I need to book?", a: "The more notice the better, but we\u2019ve turned events around in as little as 48 hours. For larger events or peak season (Oct\u2013Jan), we recommend at least 2\u20134 weeks." },
  { q: "Do you cover all of Victoria?", a: "Yes. Melbourne metro, Geelong, Ballarat, Bendigo, Mornington Peninsula, Yarra Valley \u2014 anywhere in Victoria." },
  { q: "How much does it cost?", a: "Every event is different, so we quote based on your specific needs \u2014 guest count, venue, services required. Call or message for a free no-obligation quote." },
];

const FOOTER_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

/* ─── STYLES ─── */

const eb: React.CSSProperties = { color: "#C9A96E", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", marginBottom: 16 };
const gb: React.CSSProperties = { width: 32, height: 2, background: "#C9A96E", borderRadius: 2, marginBottom: 28 };
const pBtn: React.CSSProperties = { background: "#C9A96E", color: "#0D0D0D", padding: "16px 36px", borderRadius: 10, fontWeight: 500, fontSize: 14, textDecoration: "none", minWidth: 200, textAlign: "center", display: "inline-flex", justifyContent: "center", alignItems: "center" };
const sBtn: React.CSSProperties = { background: "transparent", border: "1px solid rgba(255,255,255,0.15)", color: "#F5F0E8", padding: "16px 36px", borderRadius: 10, fontSize: 14, textDecoration: "none", minWidth: 200, textAlign: "center", display: "inline-flex", justifyContent: "center", alignItems: "center" };

/* ─── HELPERS ─── */

function scrollTo(href: string) {
  const el = document.getElementById(href.replace("#", ""));
  if (el) { const y = el.getBoundingClientRect().top + window.scrollY - 80; window.scrollTo({ top: y, behavior: "smooth" }); }
}

function useScrolled(t = 50) {
  const [s, set] = useState(false);
  useEffect(() => { const h = () => set(window.scrollY > t); window.addEventListener("scroll", h, { passive: true }); return () => window.removeEventListener("scroll", h); }, [t]);
  return s;
}

function FI({ children, delay = 0, className, style }: { children: React.ReactNode; delay?: number; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const iv = useInView(ref, { once: true, margin: "-60px" });
  return <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={iv ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay, ease: "easeOut" as const }} className={className} style={style}>{children}</motion.div>;
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
      <div onClick={() => setOpen(!open)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", padding: "28px 0" }}>
        <span style={{ color: open ? "#F5F0E8" : "rgba(245,240,232,0.8)", fontSize: 18, fontWeight: 500, paddingRight: 16, transition: "color 0.2s" }}>{q}</span>
        <span style={{ color: "#C9A96E", fontSize: 24, flexShrink: 0 }}>{open ? "\u2212" : "+"}</span>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25, ease: "easeOut" as const }} style={{ overflow: "hidden" }}>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, lineHeight: 1.8, paddingTop: 12, paddingBottom: 28 }}>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ═══════════ MAIN PAGE ═══════════ */

export default function Home() {
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => { document.body.style.overflow = menuOpen ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [menuOpen]);

  return (
    <>
      <style>{`
        .hide-scrollbar::-webkit-scrollbar{display:none}
        .hide-scrollbar{scrollbar-width:none}
        .grid-4{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
        .grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
        .grid-stats{display:grid;grid-template-columns:repeat(4,1fr)}
        .selections-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
        .flex-about{display:flex;gap:80px;align-items:center;flex-wrap:wrap}
        .flex-steps{display:flex;justify-content:center;gap:60px;flex-wrap:wrap;align-items:flex-start;position:relative}
        .nav-links{display:flex;gap:32px;align-items:center}
        .nav-hamburger{display:none;flex-direction:column;cursor:pointer;gap:5px}
        .step-connect{display:block}
        @media(max-width:768px){
          .grid-4{grid-template-columns:repeat(2,1fr)!important}
          .grid-3{grid-template-columns:1fr!important}
          .grid-stats{grid-template-columns:repeat(2,1fr)!important}
          .selections-grid{grid-template-columns:1fr!important}
          .flex-about{flex-direction:column!important;gap:48px!important}
          .flex-steps{flex-direction:column!important;align-items:center!important;gap:48px!important}
          .section-pad{padding:100px 20px!important}
          .hero-heading{font-size:36px!important}
          .hero-buttons{flex-direction:column!important;align-items:center!important}
          .hero-btn{width:100%!important;max-width:300px!important;justify-content:center!important}
          .nav-links{display:none!important}
          .nav-hamburger{display:flex!important}
          .step-connect{display:none!important}
          .gallery-card{width:280px!important;height:360px!important}
          .cta-card{padding:48px 24px!important}
          .footer-top{flex-direction:column!important;gap:32px!important;text-align:center!important}
          .footer-bottom{flex-direction:column!important;gap:8px!important;text-align:center!important}
          .stat-number{font-size:32px!important}
          .section-heading{font-size:28px!important}
        }
        @media(max-width:480px){
          .grid-4{grid-template-columns:1fr!important}
          .hero-heading{font-size:28px!important}
          .section-heading{font-size:24px!important}
        }
      `}</style>

      {/* ═══ NAVBAR ═══ */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", transition: "all 0.3s", background: scrolled ? "rgba(0,0,0,0.85)" : "transparent", backdropFilter: scrolled ? "blur(12px)" : "none", WebkitBackdropFilter: scrolled ? "blur(12px)" : "none" }}>
        <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} style={{ color: "#F5F0E8", fontSize: 14, fontWeight: 500, letterSpacing: 2, textTransform: "uppercase", textDecoration: "none" }}>Alcohol Anywhere</a>
        <div className="nav-links">
          {NAV_LINKS.map((l) => <a key={l.href} href={l.href} onClick={(e) => { e.preventDefault(); scrollTo(l.href); }} style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, textDecoration: "none" }}>{l.label}</a>)}
          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo("#contact"); }} style={{ color: "#C9A96E", fontSize: 13, border: "1px solid rgba(201,169,110,0.3)", padding: "8px 20px", borderRadius: 50, textDecoration: "none" }}>Get a quote</a>
        </div>
        <div className="nav-hamburger" onClick={() => setMenuOpen(true)}>
          <div style={{ width: 24, height: 2, background: "#F5F0E8" }} />
          <div style={{ width: 24, height: 2, background: "#F5F0E8" }} />
          <div style={{ width: 24, height: 2, background: "#F5F0E8" }} />
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 100, background: "#0D0D0D", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 40 }}>
          <button onClick={() => setMenuOpen(false)} style={{ position: "absolute", top: 24, right: 24, color: "#F5F0E8", fontSize: 28, cursor: "pointer", background: "none", border: "none" }}>&#x2715;</button>
          {[...NAV_LINKS, { label: "Contact", href: "#contact" }].map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => { e.preventDefault(); setMenuOpen(false); setTimeout(() => scrollTo(l.href), 100); }} style={{ color: "#F5F0E8", fontSize: 24, textDecoration: "none", fontWeight: 500 }}>{l.label}</a>
          ))}
          <a href="#contact" onClick={(e) => { e.preventDefault(); setMenuOpen(false); setTimeout(() => scrollTo("#contact"), 100); }} style={{ color: "#C9A96E", fontSize: 20, textDecoration: "none", border: "1px solid rgba(201,169,110,0.3)", padding: "12px 32px", borderRadius: 50 }}>Get a quote</a>
        </div>
      )}

      <main>
        {/* ═══ HERO ═══ */}
        <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 24px 80px", position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
            <img src="/images/hero-bar.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.20 }} />
          </div>
          <div style={{ position: "absolute", inset: 0, zIndex: 0, background: "linear-gradient(to bottom, rgba(13,13,13,0.2) 0%, rgba(13,13,13,0.85) 60%, #0D0D0D 100%)" }} />

          <div style={{ position: "relative", zIndex: 1 }}>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: "easeOut" as const }} style={{ color: "#C9A96E", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", marginBottom: 24 }}>
              Victoria&apos;s only standalone event licence
            </motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.1 }} style={{ width: 48, height: 1, background: "#C9A96E", margin: "0 auto 32px" }} />
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" as const }} className="hero-heading" style={{ color: "#F5F0E8", fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 500, lineHeight: 1.08, letterSpacing: -0.5, margin: 0 }}>
              Your event.<br />Licensed to serve.
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" as const }} style={{ color: "rgba(255,255,255,0.4)", fontSize: 16, lineHeight: 1.7, maxWidth: 480, margin: "28px auto 0" }}>
              One of Victoria&apos;s rarest liquor licences. Professional bar setups. Experienced staff. Making Melbourne events unforgettable since&nbsp;1999.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45, ease: "easeOut" as const }} className="hero-buttons" style={{ display: "flex", gap: 20, marginTop: 48, justifyContent: "center", flexWrap: "wrap" }}>
              <a href="https://wa.me/61499777321" target="_blank" rel="noopener noreferrer" className="hero-btn" style={pBtn}>Book a free consult</a>
              <a href="#services" className="hero-btn" onClick={(e) => { e.preventDefault(); scrollTo("#services"); }} style={sBtn}>View services</a>
            </motion.div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.6 }} style={{ color: "rgba(255,255,255,0.2)", fontSize: 13, marginTop: 24 }}>
              or call directly — <a href="tel:0499777321" style={{ color: "inherit", textDecoration: "none" }}>0499 777 321</a>
            </motion.p>
          </div>
        </section>

        {/* ═══ STATS ═══ */}
        <section style={{ background: "#111111", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="grid-stats" style={{ maxWidth: 1152, margin: "0 auto" }}>
            {STATS.map((s, i) => (
              <FI key={i} delay={i * 0.08}>
                <div style={{ padding: "56px 24px", textAlign: "center", borderRight: i < 3 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
                  <div className="stat-number" style={{ color: "#C9A96E", fontSize: 40, fontWeight: 500, marginBottom: 8 }}>{s.value}</div>
                  <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, textTransform: "uppercase", letterSpacing: 2 }}>{s.label}</div>
                </div>
              </FI>
            ))}
          </div>
        </section>

        {/* ═══ SERVICES ═══ */}
        <section id="services" className="section-pad" style={{ padding: "160px 24px", maxWidth: 1152, margin: "0 auto" }}>
          <FI><p style={eb}>What we bring to your event</p></FI>
          <FI delay={0.1}><h2 className="section-heading" style={{ color: "#F5F0E8", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 500, marginBottom: 24 }}>Licence. Bar. Staff. Sorted.</h2></FI>
          <FI delay={0.15}><p style={{ color: "rgba(255,255,255,0.4)", fontSize: 16, lineHeight: 1.7, maxWidth: 640, marginBottom: 80 }}>Most event bar companies just pour drinks. We start where nobody else can — with the licence itself. Alcohol Anywhere holds one of Victoria&apos;s oldest standalone liquor licences, meaning we can legally authorise alcohol sales at any venue, even those without their own licence. Then we bring the bar, the staff, and the experience.</p></FI>
          <div className="grid-3">
            {SERVICES.map((s, i) => (
              <FI key={i} delay={0.2 + i * 0.1}>
                <div style={{ background: "#111111", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, overflow: "hidden", transition: "all 0.3s" }}>
                  <div style={{ height: 180, width: "100%", overflow: "hidden", position: "relative" }}>
                    <img src={s.img} alt={s.title} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.4 }} />
                    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 60, background: "linear-gradient(to bottom, transparent, #111111)" }} />
                  </div>
                  <div style={{ padding: 40, marginTop: -20, position: "relative" }}>
                    <div style={gb} />
                    <h3 style={{ color: "#F5F0E8", fontSize: 20, fontWeight: 500, marginBottom: 16 }}>{s.title}</h3>
                    <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, lineHeight: 1.8 }}>{s.body}</p>
                  </div>
                </div>
              </FI>
            ))}
          </div>
        </section>

        {/* ═══ PREMIUM SELECTIONS ═══ */}
        <section className="section-pad" style={{ padding: "160px 24px", maxWidth: 1152, margin: "0 auto" }}>
          <FI><p style={eb}>What we pour</p></FI>
          <FI delay={0.1}><h2 className="section-heading" style={{ color: "#F5F0E8", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 500, marginBottom: 20 }}>Only the good stuff</h2></FI>
          <FI delay={0.15}><p style={{ color: "rgba(255,255,255,0.4)", fontSize: 16, lineHeight: 1.7, maxWidth: 560, marginBottom: 60 }}>Don Julio 1942. Clase Azul. Hennessy XO. Veuve Clicquot. Belvedere. Four Pillars. Penfolds. We pour what the best bars pour — premium spirits, champagne, local wines, and craft beer. Your guests won&apos;t be drinking house.</p></FI>
          <div className="selections-grid grid-3">
            {SELECTIONS.map((item, i) => (
              <FI key={i} delay={0.2 + i * 0.1}>
                <div style={{ aspectRatio: "3/4", borderRadius: 16, overflow: "hidden", position: "relative" }}>
                  <img src={item.img} alt={item.label} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "50%", background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)" }} />
                  <div style={{ position: "absolute", bottom: 24, left: 24, color: "white", fontSize: 18, fontWeight: 500 }}>{item.label}</div>
                </div>
              </FI>
            ))}
          </div>
        </section>

        {/* ═══ EVENT TYPES ═══ */}
        <section className="section-pad" style={{ padding: "160px 24px", maxWidth: 1152, margin: "0 auto" }}>
          <FI><p style={eb}>Who we work with</p></FI>
          <FI delay={0.1}><h2 className="section-heading" style={{ color: "#F5F0E8", fontSize: "clamp(24px, 3.5vw, 40px)", fontWeight: 500, marginBottom: 80 }}>From warehouse raves to black-tie weddings</h2></FI>
          <div className="grid-4">
            {EVENT_TYPES.map((e, i) => (
              <FI key={i} delay={0.12 + i * 0.05}>
                <div style={{ background: "#111111", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, padding: 32, transition: "all 0.3s" }}>
                  <div style={{ width: 32, height: 2, background: "#C9A96E", borderRadius: 2, marginBottom: 20 }} />
                  <h3 style={{ color: "#F5F0E8", fontSize: 16, fontWeight: 500, marginBottom: 8 }}>{e.title}</h3>
                  <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, lineHeight: 1.6 }}>{e.desc}</p>
                </div>
              </FI>
            ))}
          </div>
        </section>

        {/* ═══ HOW IT WORKS ═══ */}
        <section className="section-pad" style={{ padding: "160px 24px", maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <FI><p style={eb}>How it works</p></FI>
          <FI delay={0.1}><h2 className="section-heading" style={{ color: "#F5F0E8", fontSize: "clamp(24px, 3.5vw, 40px)", fontWeight: 500, marginBottom: 80 }}>Three steps. Zero stress.</h2></FI>
          <div className="flex-steps">
            <div className="step-connect" style={{ position: "absolute", top: 32, left: "calc(16.67% + 32px)", right: "calc(16.67% + 32px)", borderTop: "2px dashed rgba(201,169,110,0.3)", pointerEvents: "none" }} />
            {STEPS.map((s, i) => (
              <FI key={i} delay={0.15 + i * 0.12} style={{ flex: 1, minWidth: 220, textAlign: "center" }}>
                <div style={{ width: 64, height: 64, borderRadius: "50%", border: "2px solid #C9A96E", display: "flex", alignItems: "center", justifyContent: "center", color: "#C9A96E", fontSize: 20, fontWeight: 500, margin: "0 auto 24px", background: "#0D0D0D", position: "relative", zIndex: 2 }}>{s.num}</div>
                <h3 style={{ color: "#F5F0E8", fontSize: 20, fontWeight: 500, marginBottom: 12 }}>{s.title}</h3>
                <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, lineHeight: 1.7, maxWidth: 260, margin: "0 auto" }}>{s.desc}</p>
              </FI>
            ))}
          </div>
        </section>

        {/* ═══ ABOUT ═══ */}
        <section id="about" className="section-pad" style={{ padding: "160px 24px", maxWidth: 1152, margin: "0 auto" }}>
          <div className="flex-about">
            <FI style={{ flex: 1, minWidth: 300 }}>
              <div style={{ width: '100%', aspectRatio: '4/5', background: 'linear-gradient(135deg, rgba(201,169,110,0.08) 0%, rgba(201,169,110,0.02) 100%)', borderRadius: '20px', border: '1px solid rgba(201,169,110,0.15)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
                <div style={{ width: '64px', height: '2px', background: '#C9A96E', borderRadius: '2px' }} />
                <span style={{ color: '#C9A96E', fontSize: '16px', fontWeight: 500, letterSpacing: '3px', textTransform: 'uppercase' }}>Alcohol</span>
                <span style={{ color: '#C9A96E', fontSize: '16px', fontWeight: 500, letterSpacing: '3px', textTransform: 'uppercase' }}>Anywhere</span>
                <div style={{ width: '64px', height: '2px', background: '#C9A96E', borderRadius: '2px' }} />
                <span style={{ color: 'rgba(201,169,110,0.3)', fontSize: '11px', letterSpacing: '2px', marginTop: '8px' }}>EST. 1999</span>
              </div>
            </FI>
            <FI delay={0.15} style={{ flex: 1, minWidth: 300 }}>
              <p style={eb}>Meet Hristo</p>
              <div style={{ width: 48, height: 2, background: "#C9A96E", borderRadius: 2, marginBottom: 32 }} />
              <h2 className="section-heading" style={{ color: "#F5F0E8", fontSize: "clamp(24px, 3vw, 40px)", fontWeight: 500, lineHeight: 1.2, marginBottom: 32 }}>25 years. One mission. Make Melbourne the party capital.</h2>
              <p style={{ color: "rgba(255,255,255,0.4)", lineHeight: 1.8, marginBottom: 24 }}>I&apos;m Hristo Matovski. In 1999, I acquired one of Victoria&apos;s rarest standalone liquor licences — and I&apos;ve been putting it to work ever since. Over 25 years, I&apos;ve helped thousands of event hosts do something most people don&apos;t even know is possible: legally sell alcohol at any venue in Victoria, even ones without their own licence.</p>
              <p style={{ color: "rgba(255,255,255,0.4)", lineHeight: 1.8, marginBottom: 24 }}>From underground warehouse parties to waterfront weddings, corporate launches to community festivals — I&apos;ve seen and served it all. I don&apos;t just hand over a piece of paper. I bring the bar, the crew, and decades of experience making sure your event runs without a hitch.</p>
              <p style={{ color: "rgba(255,255,255,0.5)", fontWeight: 500, lineHeight: 1.8 }}>This isn&apos;t a franchise. It&apos;s not a chain. It&apos;s me, my licence, and a crew I trust. When you call Alcohol Anywhere, you get Hristo.</p>
              <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo("#contact"); }} style={{ color: "#C9A96E", fontSize: 14, fontWeight: 500, marginTop: 32, textDecoration: "none", display: "inline-block" }}>Get in touch &rarr;</a>
            </FI>
          </div>
        </section>

        {/* ═══ TESTIMONIAL ═══ */}
        <section className="section-pad" style={{ padding: "160px 24px", textAlign: "center", maxWidth: 720, margin: "0 auto" }}>
          <FI>
            <div style={{ color: "rgba(201,169,110,0.2)", fontSize: 96, lineHeight: 1, marginBottom: 24, fontFamily: "serif" }}>&ldquo;</div>
            <blockquote style={{ color: "#F5F0E8", fontSize: "clamp(18px, 2.5vw, 28px)", fontStyle: "italic", fontFamily: "serif", lineHeight: 1.6, margin: 0 }}>Hristo sorted our licence in 48 hours and had the bar set up before we&apos;d even finished decorating. Absolute legend.</blockquote>
            <p style={{ color: "rgba(255,255,255,0.25)", fontSize: 14, marginTop: 32 }}>— Sarah &amp; James, Warehouse Wedding, Collingwood</p>
          </FI>
        </section>

        {/* ═══ GALLERY ═══ */}
        <section id="gallery" className="section-pad" style={{ padding: "160px 24px" }}>
          <div style={{ maxWidth: 1152, margin: "0 auto" }}>
            <FI><p style={eb}>Past events</p></FI>
            <FI delay={0.1}><h2 className="section-heading" style={{ color: "#F5F0E8", fontSize: "clamp(24px, 3.5vw, 40px)", fontWeight: 500, marginBottom: 60 }}>Every event tells a story</h2></FI>
          </div>
          <FI delay={0.2}>
            <div className="hide-scrollbar" style={{ display: "flex", gap: 16, overflowX: "auto", paddingBottom: 20, paddingLeft: "max(24px, calc((100vw - 1152px) / 2))", paddingRight: 24, cursor: "grab" }}>
              {GALLERY_ITEMS.map((c, i) => (
                <div key={i} className="gallery-card" style={{ flexShrink: 0, width: 340, height: 420, borderRadius: 16, overflow: "hidden", position: "relative" }}>
                  <img src={c.img} alt={c.title} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "50%", background: "linear-gradient(to top, rgba(0,0,0,0.75), transparent)" }} />
                  <div style={{ position: "absolute", bottom: 24, left: 24 }}>
                    <span style={{ color: "white", fontSize: 15, fontWeight: 500, display: "block" }}>{c.title}</span>
                    <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, marginTop: 4, display: "block" }}>{c.sub}</span>
                  </div>
                </div>
              ))}
            </div>
          </FI>
        </section>

        {/* ═══ FAQ ═══ */}
        <section className="section-pad" style={{ padding: "160px 24px", maxWidth: 720, margin: "0 auto" }}>
          <FI><p style={eb}>Common questions</p></FI>
          <FI delay={0.1}><h2 className="section-heading" style={{ color: "#F5F0E8", fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 500, marginBottom: 80 }}>Everything you need to know</h2></FI>
          <FI delay={0.2}><div>{FAQS.map((f) => <FaqItem key={f.q} q={f.q} a={f.a} />)}</div></FI>
        </section>

        {/* ═══ CTA ═══ */}
        <section id="contact" className="section-pad" style={{ padding: "160px 24px" }}>
          <FI>
            <div className="cta-card" style={{ maxWidth: 640, margin: "0 auto", background: "#111111", border: "1px solid rgba(201,169,110,0.15)", borderRadius: 20, padding: 64, textAlign: "center", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at top, rgba(201,169,110,0.05) 0%, transparent 60%)", borderRadius: 20, pointerEvents: "none" }} />
              <div style={{ position: "relative", zIndex: 1 }}>
                <h2 style={{ color: "#F5F0E8", fontSize: 32, fontWeight: 500 }}>Ready to licence your next event?</h2>
                <p style={{ color: "rgba(255,255,255,0.35)", marginTop: 12, marginBottom: 48 }}>Free consultation. No obligation. Just a conversation about what you need.</p>
                <div className="hero-buttons" style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" }}>
                  <a href="https://wa.me/61499777321" target="_blank" rel="noopener noreferrer" className="hero-btn" style={pBtn}>Book a free consult</a>
                  <a href="tel:0499777321" className="hero-btn" style={sBtn}>Call 0499 777 321</a>
                </div>
                <p style={{ color: "rgba(255,255,255,0.2)", fontSize: 13, marginTop: 20 }}>or email <a href="mailto:sales@alcoholanywhere.com" style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: 3 }}>sales@alcoholanywhere.com</a></p>
              </div>
            </div>
          </FI>
        </section>
      </main>

      {/* ═══ FOOTER ═══ */}
      <footer style={{ background: "#111111", borderTop: "1px solid rgba(255,255,255,0.04)", padding: "64px 24px" }}>
        <div style={{ maxWidth: 1152, margin: "0 auto" }}>
          <div className="footer-top" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 40 }}>
            <div>
              <div style={{ color: "rgba(245,240,232,0.4)", fontSize: 14, letterSpacing: 2, textTransform: "uppercase" }}>Alcohol Anywhere</div>
              <div style={{ color: "rgba(255,255,255,0.2)", fontSize: 12, marginTop: 8 }}>Event liquor licences for all of Victoria</div>
            </div>
            <div style={{ display: "flex", gap: 32, alignItems: "center", flexWrap: "wrap" }}>
              {FOOTER_LINKS.map((l) => <a key={l.href} href={l.href} onClick={(e) => { e.preventDefault(); scrollTo(l.href); }} style={{ color: "rgba(255,255,255,0.25)", fontSize: 12, textDecoration: "none" }}>{l.label}</a>)}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <a href="tel:0499777321" style={{ color: "rgba(255,255,255,0.25)", fontSize: 12, textDecoration: "none" }}>0499 777 321</a>
              <a href="mailto:sales@alcoholanywhere.com" style={{ color: "rgba(255,255,255,0.25)", fontSize: 12, textDecoration: "none" }}>sales@alcoholanywhere.com</a>
            </div>
          </div>
          <div style={{ height: 1, background: "rgba(255,255,255,0.04)", margin: "40px 0" }} />
          <div className="footer-bottom" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
            <span style={{ color: "rgba(255,255,255,0.15)", fontSize: 11 }}>&copy; 2026 Alcohol Anywhere. All rights reserved.</span>
            <span style={{ color: "rgba(255,255,255,0.15)", fontSize: 11 }}>Melbourne, Victoria</span>
          </div>
        </div>
      </footer>

      {/* ═══ WHATSAPP FLOATING BUTTON ═══ */}
      <a
        href="https://wa.me/61499777321?text=Hey%20Hristo%2C%20I%27m%20interested%20in%20your%20event%20licensing%20services"
        target="_blank"
        rel="noopener noreferrer"
        style={{ position: "fixed", bottom: 24, right: 24, zIndex: 90, width: 60, height: 60, borderRadius: "50%", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.3)", transition: "transform 0.2s", textDecoration: "none" }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        <svg viewBox="0 0 24 24" width="28" height="28" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
      </a>
    </>
  );
}
