const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#111111] border-t border-white/[0.04] py-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Top row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Left — brand */}
          <div>
            <span className="text-[#F5F0E8]/40 text-sm uppercase tracking-[2px] block">
              Alcohol Anywhere
            </span>
            <span className="text-white/20 text-xs mt-2 block">
              Event liquor licences for all of Victoria
            </span>
          </div>

          {/* Centre — links */}
          <div className="flex items-center gap-8">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-white/25 text-xs hover:text-white/50 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Right — contact */}
          <div className="flex flex-col items-start md:items-end gap-1">
            <a
              href="tel:0499777321"
              className="text-white/25 text-xs hover:text-white/50 transition-colors"
            >
              0499 777 321
            </a>
            <a
              href="mailto:sales@alcoholanywhere.com"
              className="text-white/25 text-xs hover:text-white/50 transition-colors"
            >
              sales@alcoholanywhere.com
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/[0.04] my-8" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="text-white/15 text-xs">
            &copy; 2026 Alcohol Anywhere. All rights reserved.
          </span>
          <span className="text-white/15 text-xs">Melbourne, Victoria</span>
        </div>
      </div>
    </footer>
  );
}
