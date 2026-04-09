const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer
      style={{
        background: "#111111",
        borderTop: "1px solid rgba(255,255,255,0.04)",
      }}
      className="py-16 px-6"
    >
      <div className="max-w-6xl mx-auto">
        {/* Top row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Left — brand */}
          <div>
            <span
              style={{ color: "rgba(245,240,232,0.4)" }}
              className="text-sm uppercase tracking-[2px] block"
            >
              Alcohol Anywhere
            </span>
            <span
              style={{ color: "rgba(255,255,255,0.2)" }}
              className="text-xs mt-2 block"
            >
              Event liquor licences for all of Victoria
            </span>
          </div>

          {/* Centre — links */}
          <div className="flex items-center gap-8">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                style={{ color: "rgba(255,255,255,0.25)" }}
                className="text-xs hover:!text-white/50 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Right — contact */}
          <div className="flex flex-col items-start md:items-end gap-1">
            <a
              href="tel:0499777321"
              style={{ color: "rgba(255,255,255,0.25)" }}
              className="text-xs hover:!text-white/50 transition-colors"
            >
              0499 777 321
            </a>
            <a
              href="mailto:sales@alcoholanywhere.com"
              style={{ color: "rgba(255,255,255,0.25)" }}
              className="text-xs hover:!text-white/50 transition-colors"
            >
              sales@alcoholanywhere.com
            </a>
          </div>
        </div>

        {/* Divider */}
        <div
          style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
          className="my-10"
        />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
          <span style={{ color: "rgba(255,255,255,0.15)" }} className="text-xs">
            &copy; 2026 Alcohol Anywhere. All rights reserved.
          </span>
          <span style={{ color: "rgba(255,255,255,0.15)" }} className="text-xs">
            Melbourne, Victoria
          </span>
        </div>
      </div>
    </footer>
  );
}
