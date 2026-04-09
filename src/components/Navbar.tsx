"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
];

function scrollTo(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) {
    const y = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: y, behavior: "smooth" });
  }
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-black/80 backdrop-blur-md border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-5">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            style={{ color: "#F5F0E8" }}
            className="text-sm font-medium uppercase tracking-[2px]"
          >
            Alcohol Anywhere
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(l.href);
                }}
                style={{ color: "rgba(255,255,255,0.4)" }}
                className="text-sm hover:!text-white/80 transition-colors"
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
              style={{ color: "#C9A96E", borderColor: "rgba(201,169,110,0.3)" }}
              className="text-sm px-5 py-2 rounded-full border hover:!border-[rgba(201,169,110,0.6)] transition-colors"
            >
              Get a quote
            </a>
          </div>

          {/* Mobile hamburger */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setOpen(true);
            }}
            style={{ color: "#F5F0E8" }}
            className="md:hidden"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </a>
        </div>
      </nav>

      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setOpen(false);
            }}
            style={{ color: "#F5F0E8" }}
            className="absolute top-5 right-6"
            aria-label="Close menu"
          >
            <X size={28} />
          </a>
          <div className="flex flex-col items-center gap-10">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(false);
                  setTimeout(() => scrollTo(l.href), 100);
                }}
                style={{ color: "#F5F0E8" }}
                className="text-2xl hover:opacity-80 transition-opacity"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                setOpen(false);
                setTimeout(() => scrollTo("#contact"), 100);
              }}
              style={{ color: "#C9A96E", borderColor: "rgba(201,169,110,0.3)" }}
              className="text-2xl px-8 py-3 rounded-full border mt-4"
            >
              Get a quote
            </a>
          </div>
        </div>
      )}
    </>
  );
}
