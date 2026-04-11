import { brand, location, hours } from "@/data/content";

export function Info() {
  return (
    <section id="infos" className="bg-kika-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 pt-20 md:pt-28 pb-20 md:pb-28">
        {/* Header */}
        <div className="mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-body font-semibold tracking-[0.3em] uppercase text-kika-orange mb-5">
            <span className="w-6 h-px bg-kika-orange" />
            Venir nous voir
          </span>
          <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-[1.1] text-kika-dark text-balance">
            Tout ce qu'il faut{" "}
            <em className="italic font-normal text-kika-dark/50">savoir.</em>
          </h2>
        </div>

        {/* Main grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Adresse */}
          <div className="bg-white rounded-2xl p-8 border border-kika-sand/60 hover:shadow-md transition-all duration-300 md:col-span-1">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-11 h-11 rounded-xl bg-kika-orange/10 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-kika-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-kika-dark mb-1">Adresse</h3>
                <p className="font-body text-sm text-kika-warm/60">Comment nous trouver</p>
              </div>
            </div>
            <p className="font-display text-2xl font-medium text-kika-dark leading-tight mb-2">
              {location.address}
            </p>
            <p className="font-body text-base text-kika-warm mb-1">{location.neighborhood}</p>
            <p className="font-body text-sm text-kika-warm/70 mb-6">{location.description}</p>
            <div className="flex items-center gap-2 text-xs font-body text-kika-warm/60 mb-6">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
              Métro : {location.metro}
            </div>
            <a
              href={location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-body text-sm font-semibold text-kika-orange hover:gap-4 transition-all duration-200"
            >
              Ouvrir dans Maps
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>

          {/* Horaires */}
          <div className="bg-kika-dark rounded-2xl p-8 md:col-span-1">
            <div className="flex items-start gap-4 mb-7">
              <div className="w-11 h-11 rounded-xl bg-kika-cream/10 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-kika-cream/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-kika-cream mb-1">Horaires</h3>
                <p className="font-body text-sm text-kika-cream/40">Ouvert tous les jours</p>
              </div>
            </div>

            <div className="space-y-4">
              {hours.map((slot, i) =>
                slot.days ? (
                  <div key={i} className="flex justify-between items-start gap-3 py-3 border-b border-kika-cream/10 last:border-0">
                    <span className="font-body text-sm text-kika-cream/60 flex-shrink-0">{slot.days}</span>
                    <span className="font-body text-sm font-semibold text-kika-cream text-right">{slot.time}</span>
                  </div>
                ) : (
                  <p key={i} className="font-body text-xs italic text-kika-orange/70 pb-1">
                    {slot.time}
                  </p>
                )
              )}
            </div>

            {location.hasTerrace && (
              <div className="mt-6 flex items-center gap-2 px-4 py-3 rounded-xl bg-kika-orange/10 border border-kika-orange/20">
                <span className="text-sm">☀️</span>
                <p className="font-body text-xs font-semibold text-kika-orange">
                  Terrasse ouverte aux beaux jours
                </p>
              </div>
            )}
          </div>

          {/* Contact & Réseaux */}
          <div className="flex flex-col gap-5 md:col-span-2 lg:col-span-1">
            {/* Contact */}
            <div className="bg-white rounded-2xl p-7 border border-kika-sand/60 hover:shadow-sm transition-all duration-300 flex-1">
              <h3 className="font-display text-xl font-semibold text-kika-dark mb-5">Contact</h3>
              <div className="space-y-4">
                <a
                  href={`tel:${brand.phone}`}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-kika-cream-dark flex items-center justify-center flex-shrink-0 group-hover:bg-kika-orange/10 transition-colors">
                    <svg className="w-4 h-4 text-kika-warm group-hover:text-kika-orange transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <span className="font-body text-sm text-kika-dark group-hover:text-kika-orange transition-colors">
                    {brand.phone}
                  </span>
                </a>
                <a
                  href={`mailto:${brand.email}`}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-kika-cream-dark flex items-center justify-center flex-shrink-0 group-hover:bg-kika-orange/10 transition-colors">
                    <svg className="w-4 h-4 text-kika-warm group-hover:text-kika-orange transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="font-body text-sm text-kika-dark group-hover:text-kika-orange transition-colors">
                    {brand.email}
                  </span>
                </a>
              </div>
            </div>

            {/* Réseaux sociaux */}
            <div className="bg-kika-orange rounded-2xl p-7">
              <h3 className="font-display text-xl font-semibold text-white mb-2">@dakika</h3>
              <p className="font-body text-sm text-white/70 mb-5 leading-relaxed">
                Les plats du jour, les soirées, la terrasse. Suivez-nous sur Instagram.
              </p>
              <a
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-kika-orange font-body font-semibold text-sm hover:bg-kika-cream transition-colors duration-200"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                Suivre sur Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
