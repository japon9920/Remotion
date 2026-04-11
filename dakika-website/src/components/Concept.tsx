import { images, reservationUrl } from "@/data/content";

const pillars = [
  {
    number: "01",
    title: "Simple & bien fait",
    desc: "Des recettes qui ont du sens. Des ingrédients qu'on reconnaît. Des saveurs qui reviennent en tête le lendemain.",
  },
  {
    number: "02",
    title: "Tout à partager",
    desc: "Planches, arancini, pâtes à diviser — ici on mange ensemble, pas chacun dans son coin.",
  },
  {
    number: "03",
    title: "Cocktails à la carte",
    desc: "Spritz, Negroni, créations maison. Le bar fait partie du repas, pas une option.",
  },
  {
    number: "04",
    title: "La terrasse",
    desc: "Ouverte aux beaux jours, courue dès le premier rayon de soleil. Une des meilleures tables du 11e.",
  },
];

export function Concept() {
  return (
    <section id="concept" className="bg-kika-dark text-kika-cream overflow-hidden">
      {/* Top visual + intro */}
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 pt-20 md:pt-28 pb-16 md:pb-20">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-body font-semibold tracking-[0.3em] uppercase text-kika-orange mb-6">
              <span className="w-6 h-px bg-kika-orange" />
              Le concept
            </span>
            <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-[1.1] mb-7 text-balance">
              L'Italie,{" "}
              <em className="italic font-normal text-kika-cream/60">
                sans prise de tête
              </em>{" "}
              et avec beaucoup de{" "}
              <span className="text-kika-orange">générosité.</span>
            </h2>
            <p className="font-body text-kika-cream/60 text-base md:text-lg leading-relaxed mb-6">
              Da Kika c'est la cantine italienne qu'on cherchait à Paris. Pas une
              trattoria carte postale, pas un restau gastronomique inaccessible. Un
              endroit vrai, où la cuisine est honnête, les portions généreuses et
              l'ambiance franchement agréable.
            </p>
            <p className="font-body text-kika-cream/60 text-base md:text-lg leading-relaxed mb-10">
              On vient pour déjeuner vite fait mais bien fait, pour dîner entre amis
              autour d'arancini et de cocktails, pour profiter de la terrasse les
              soirs d'été. On revient parce qu'on s'y sent bien.
            </p>
            <a
              href={reservationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-body font-semibold text-kika-orange hover:gap-4 transition-all duration-200"
            >
              Réserver une table
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src={images.concept}
                alt="Ambiance Da Kika"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-kika-dark/20 rounded-2xl" />
            </div>
            {/* Floating tag */}
            <div className="absolute -bottom-4 -left-4 md:-left-8 bg-kika-orange rounded-2xl p-5 shadow-xl">
              <p className="font-display text-3xl font-bold text-white leading-none">★ 4.8</p>
              <p className="font-body text-white/80 text-xs mt-1">sur Google</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pillars grid */}
      <div className="border-t border-kika-cream/10">
        <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 py-16 md:py-20">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {pillars.map((pillar) => (
              <div key={pillar.number} className="group">
                <span className="font-display text-5xl font-bold text-kika-orange/20 group-hover:text-kika-orange/40 transition-colors duration-300 leading-none">
                  {pillar.number}
                </span>
                <h3 className="font-display text-lg font-semibold text-kika-cream mt-3 mb-3">
                  {pillar.title}
                </h3>
                <p className="font-body text-sm text-kika-cream/50 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
