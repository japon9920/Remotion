import { useState, useEffect } from "react";
import { brand, reservationUrl } from "@/data/content";

const navLinks = [
  { href: "#concept", label: "Le concept" },
  { href: "#menu", label: "La carte" },
  { href: "#ambiance", label: "Ambiance" },
  { href: "#reservation", label: "Réserver" },
  { href: "#infos", label: "Infos" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-kika-cream/95 backdrop-blur-md shadow-sm border-b border-kika-sand/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 h-16 md:h-20 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          className="flex items-center gap-2 group"
        >
          {brand.logo ? (
            <img src={brand.logo} alt={brand.name} className="h-10 md:h-12 w-auto" />
          ) : (
            <div className="flex flex-col leading-none">
              <span
                className="font-display font-bold text-2xl md:text-3xl tracking-tight"
                style={{ color: brand.logoColor }}
              >
                da kika
              </span>
              <span
                className="text-[9px] font-body font-semibold tracking-[0.2em] uppercase"
                style={{ color: brand.logoColor }}
              >
                not ordinary bar
              </span>
            </div>
          )}
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.slice(0, 4).map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className={`text-sm font-body font-medium tracking-wide transition-colors duration-200 ${
                scrolled
                  ? "text-kika-dark/70 hover:text-kika-orange"
                  : "text-kika-cream/80 hover:text-white"
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* CTA + Mobile toggle */}
        <div className="flex items-center gap-3">
          <a
            href={reservationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center px-5 py-2.5 rounded-full bg-kika-orange text-white text-sm font-body font-semibold tracking-wide hover:bg-kika-orange-dark transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            Réserver
          </a>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Menu"
          >
            <span
              className={`block w-6 h-0.5 transition-all duration-300 ${
                scrolled ? "bg-kika-dark" : "bg-white"
              } ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`block w-6 h-0.5 transition-all duration-300 ${
                scrolled ? "bg-kika-dark" : "bg-white"
              } ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-6 h-0.5 transition-all duration-300 ${
                scrolled ? "bg-kika-dark" : "bg-white"
              } ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out bg-kika-cream border-t border-kika-sand/50 ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="px-5 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-left text-base font-body font-medium text-kika-dark/70 hover:text-kika-orange transition-colors"
            >
              {link.label}
            </button>
          ))}
          <a
            href={reservationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex justify-center items-center px-6 py-3 rounded-full bg-kika-orange text-white font-body font-semibold tracking-wide hover:bg-kika-orange-dark transition-colors"
          >
            Réserver une table
          </a>
        </nav>
      </div>
    </header>
  );
}
