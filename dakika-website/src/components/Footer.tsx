import { brand, location, reservationUrl } from "@/data/content";

const footerLinks = [
  {
    title: "Découvrir",
    links: [
      { label: "Le concept", href: "#concept" },
      { label: "La carte", href: "#menu" },
      { label: "L'ambiance", href: "#ambiance" },
    ],
  },
  {
    title: "Pratique",
    links: [
      { label: "Réserver", href: reservationUrl, external: true },
      { label: "Infos & horaires", href: "#infos" },
      { label: "Nous contacter", href: `mailto:${brand.email}`, external: true },
    ],
  },
];

export function Footer() {
  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-kika-dark-2 border-t border-kika-cream/5">
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 pt-16 pb-8">
        {/* Main footer grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-14 border-b border-kika-cream/10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-2">
            <div className="mb-5">
              {brand.logo ? (
                <img src={brand.logo} alt={brand.name} className="h-12 w-auto brightness-0 invert" />
              ) : (
                <div className="flex flex-col leading-none">
                  <span
                    className="font-display font-bold text-3xl tracking-tight"
                    style={{ color: brand.logoColor }}
                  >
                    da kika
                  </span>
                  <span
                    className="text-[9px] font-body font-semibold tracking-[0.2em] uppercase mt-0.5"
                    style={{ color: brand.logoColor }}
                  >
                    not ordinary bar
                  </span>
                </div>
              )}
            </div>
            <p className="font-body text-sm text-kika-cream/40 leading-relaxed max-w-xs mb-6">
              La cantine italienne contemporaine de Paris. Simple, généreux, vivant.
            </p>
            <p className="font-body text-sm text-kika-cream/30">
              {location.address}, {location.neighborhood}
            </p>
            <p className="font-body text-sm text-kika-cream/30 mt-1">{brand.phone}</p>
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="font-body text-xs font-semibold text-kika-cream/40 tracking-[0.2em] uppercase mb-5">
                {group.title}
              </h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-body text-sm text-kika-cream/50 hover:text-kika-orange transition-colors duration-200"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <button
                        onClick={() => scrollToSection(link.href)}
                        className="font-body text-sm text-kika-cream/50 hover:text-kika-orange transition-colors duration-200 text-left"
                      >
                        {link.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-7 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-kika-cream/25">
            © {new Date().getFullYear()} Da Kika. Tous droits réservés.
          </p>

          <div className="flex items-center gap-5">
            <a
              href={brand.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-kika-cream/30 hover:text-kika-orange transition-colors duration-200"
              aria-label="Instagram"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>

            <span className="font-body text-xs text-kika-cream/25">
              Made with ♥ à Paris
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
