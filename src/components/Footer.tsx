const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-darkCard border-t border-white/[0.04] py-10 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Top row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-cream/40 text-sm uppercase tracking-[2px]">
            Alcohol Anywhere
          </span>
          <div className="flex items-center gap-6">
            {footerLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-white/25 text-xs hover:text-white/50 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/[0.04] my-6" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="text-white/20 text-xs">
            © 2026 Alcohol Anywhere. All rights reserved.
          </span>
          <span className="text-white/20 text-xs">Melbourne, Victoria</span>
        </div>
      </div>
    </footer>
  );
}
