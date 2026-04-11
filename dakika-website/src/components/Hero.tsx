import { images, reservationUrl } from "@/data/content";

export function Hero() {
  const scrollToMenu = () => {
    document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex flex-col justify-end overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={images.hero}
          alt="Da Kika – ambiance restaurant"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-kika-dark/90 via-kika-dark/40 to-transparent" />
        <div className="absolute inset-0 bg-kika-dark/20" />
      </div>

      {/* Floating label top-right */}
      <div className="absolute top-24 right-6 md:right-12 z-10">
        <div className="flex flex-col items-end gap-1 animate-fade-in animate-delay-500">
          <span className="text-xs font-body font-semibold tracking-[0.25em] uppercase text-kika-orange">
            Paris 11e
          </span>
          <span className="text-xs font-body text-white/50 tracking-wide">
            Terrasse · Cocktails · Pâtes
          </span>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 md:px-8 lg:px-12 pb-16 md:pb-24 lg:pb-28">
        <div className="max-w-3xl">
          {/* Label */}
          <div className="animate-fade-up animate-delay-100 mb-5">
            <span className="inline-flex items-center gap-2 text-xs font-body font-semibold tracking-[0.3em] uppercase text-kika-orange/90">
              <span className="w-6 h-px bg-kika-orange/70" />
              Cantine italienne · Paris
            </span>
          </div>

          {/* Main title */}
          <h1 className="animate-fade-up animate-delay-200 font-display font-bold text-white mb-6 text-balance">
            <span className="block text-[clamp(3.5rem,10vw,7rem)] leading-[0.95] tracking-tight">
              da kika.
            </span>
            <span className="block text-[clamp(1.5rem,4vw,2.8rem)] leading-snug font-normal italic text-kika-cream/75 mt-2">
              Pas ordinaire. Pas raisonnable.
            </span>
          </h1>

          {/* Description */}
          <p className="animate-fade-up animate-delay-300 font-body text-kika-cream/70 text-base md:text-lg leading-relaxed max-w-xl mb-10">
            Des pâtes qui réconfortent, des cocktails qui durent, une terrasse qu'on
            ne quitte plus. Da Kika c'est l'Italie version parisienne — simple, généreux,
            et franchement bon.
          </p>

          {/* CTAs */}
          <div className="animate-fade-up animate-delay-400 flex flex-col sm:flex-row gap-3">
            <a
              href={reservationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center items-center px-8 py-4 rounded-full bg-kika-orange text-white font-body font-semibold text-base tracking-wide hover:bg-kika-orange-dark transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-kika-orange/30"
            >
              Réserver une table
            </a>
            <button
              onClick={scrollToMenu}
              className="inline-flex justify-center items-center px-8 py-4 rounded-full border border-white/30 text-white font-body font-medium text-base tracking-wide hover:bg-white/10 hover:border-white/60 transition-all duration-200"
            >
              Voir la carte
              <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-fade-in animate-delay-500">
        <div className="flex flex-col items-center gap-2 opacity-50">
          <div className="w-px h-10 bg-white/50 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
