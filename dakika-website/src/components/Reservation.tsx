import { reservationUrl, brand } from "@/data/content";

export function Reservation() {
  return (
    <section id="reservation" className="bg-kika-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 py-24 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — CTA */}
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-body font-semibold tracking-[0.3em] uppercase text-kika-orange mb-6">
              <span className="w-6 h-px bg-kika-orange" />
              Réservation
            </span>
            <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.05] text-kika-cream mb-6 text-balance">
              Ce soir,{" "}
              <span className="text-kika-orange">da Kika</span>
              <br />
              <em className="italic font-normal text-kika-cream/50">ça vous va ?</em>
            </h2>
            <p className="font-body text-kika-cream/60 text-base md:text-lg leading-relaxed mb-10 max-w-md">
              Réservez en ligne en moins d'une minute. Choisissez votre créneau,
              votre table en terrasse ou en salle. On s'occupe du reste.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={reservationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-full bg-kika-orange text-white font-body font-semibold text-base tracking-wide hover:bg-kika-orange-dark transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-kika-orange/30"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Réserver en ligne
              </a>
              <a
                href={`tel:${brand.phone}`}
                className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-full border border-kika-cream/20 text-kika-cream font-body font-medium text-base tracking-wide hover:bg-kika-cream/10 hover:border-kika-cream/40 transition-all duration-200"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Par téléphone
              </a>
            </div>
          </div>

          {/* Right — Info cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-kika-cream/5 border border-kika-cream/10 rounded-2xl p-7 hover:bg-kika-cream/8 transition-colors duration-300">
              <div className="w-10 h-10 rounded-xl bg-kika-orange/20 flex items-center justify-center mb-5">
                <svg className="w-5 h-5 text-kika-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="font-display text-lg font-semibold text-kika-cream mb-2">Réponse immédiate</h4>
              <p className="font-body text-sm text-kika-cream/50 leading-relaxed">
                Confirmation de votre réservation instantanément par email.
              </p>
            </div>

            <div className="bg-kika-cream/5 border border-kika-cream/10 rounded-2xl p-7 hover:bg-kika-cream/8 transition-colors duration-300">
              <div className="w-10 h-10 rounded-xl bg-kika-olive/30 flex items-center justify-center mb-5">
                <svg className="w-5 h-5 text-kika-olive-light" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
                </svg>
              </div>
              <h4 className="font-display text-lg font-semibold text-kika-cream mb-2">Terrasse disponible</h4>
              <p className="font-body text-sm text-kika-cream/50 leading-relaxed">
                Précisez votre préférence terrasse ou salle lors de la réservation.
              </p>
            </div>

            <div className="bg-kika-cream/5 border border-kika-cream/10 rounded-2xl p-7 hover:bg-kika-cream/8 transition-colors duration-300">
              <div className="w-10 h-10 rounded-xl bg-kika-terra/30 flex items-center justify-center mb-5">
                <svg className="w-5 h-5 text-kika-terra" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h4 className="font-display text-lg font-semibold text-kika-cream mb-2">Groupes bienvenus</h4>
              <p className="font-body text-sm text-kika-cream/50 leading-relaxed">
                Vous êtes plus de 8 ? Contactez-nous directement pour les grandes tablées.
              </p>
            </div>

            <div className="bg-kika-orange/10 border border-kika-orange/20 rounded-2xl p-7">
              <div className="w-10 h-10 rounded-xl bg-kika-orange/20 flex items-center justify-center mb-5">
                <svg className="w-5 h-5 text-kika-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h4 className="font-display text-lg font-semibold text-kika-cream mb-2">Événements privés</h4>
              <p className="font-body text-sm text-kika-cream/50 leading-relaxed">
                Anniversaires, afterworks, repas d'entreprise. On s'adapte à vos envies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
