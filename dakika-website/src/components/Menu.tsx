import { useState } from "react";
import { menuCategories, images } from "@/data/content";

const categoryImages: Record<string, string> = {
  pastas: images.pasta,
  gnocchi: images.gnocchi,
  arancini: images.arancini,
  planches: images.planche,
  cocktails: images.cocktail,
};

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  terra: { bg: "bg-kika-terra/10", text: "text-kika-terra", border: "border-kika-terra/30" },
  olive: { bg: "bg-kika-olive/10", text: "text-kika-olive", border: "border-kika-olive/30" },
  orange: { bg: "bg-kika-orange/10", text: "text-kika-orange", border: "border-kika-orange/30" },
  warm: { bg: "bg-kika-warm/10", text: "text-kika-warm", border: "border-kika-warm/30" },
};

export function Menu() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id);

  const active = menuCategories.find((c) => c.id === activeCategory)!;
  const colors = categoryColors[active.color] ?? categoryColors.terra;

  return (
    <section id="menu" className="bg-kika-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 pt-20 md:pt-28 pb-20 md:pb-28">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-body font-semibold tracking-[0.3em] uppercase text-kika-orange mb-5">
              <span className="w-6 h-px bg-kika-orange" />
              La carte
            </span>
            <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-[1.1] text-kika-dark text-balance">
              Ce qu'on fait{" "}
              <span className="italic font-normal text-kika-dark/50">vraiment</span>
              <br />bien chez Da Kika.
            </h2>
          </div>
          <p className="font-body text-kika-warm text-sm md:text-base max-w-xs leading-relaxed">
            Produits frais, recettes maison. La carte change avec les saisons.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 md:gap-3 overflow-x-auto pb-2 mb-10 scrollbar-none -mx-5 px-5 md:mx-0 md:px-0">
          {menuCategories.map((cat) => {
            const isActive = cat.id === activeCategory;
            const c = categoryColors[cat.color] ?? categoryColors.terra;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-full font-body text-sm font-medium transition-all duration-250 border ${
                  isActive
                    ? `bg-kika-dark text-kika-cream border-kika-dark`
                    : `${c.bg} ${c.text} ${c.border} hover:opacity-80`
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active category content */}
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          {/* Category image + description */}
          <div className="lg:col-span-2">
            <div className="sticky top-24">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                <img
                  src={categoryImages[active.id]}
                  alt={active.label}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex items-start gap-4">
                <span className="text-4xl">{active.icon}</span>
                <div>
                  <h3 className="font-display text-2xl font-bold text-kika-dark mb-1">
                    {active.label}
                  </h3>
                  <p className={`font-body text-sm font-medium ${colors.text}`}>
                    {active.description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Items list */}
          <div className="lg:col-span-3 space-y-4">
            {active.items.map((item, i) => (
              <div
                key={i}
                className="group bg-white rounded-2xl p-6 hover:shadow-md transition-all duration-300 border border-kika-sand/60 hover:border-kika-sand"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-display text-lg font-semibold text-kika-dark">
                      {item.name}
                    </h4>
                    {"tag" in item && item.tag && (
                      <span className={`text-xs font-body font-semibold px-2.5 py-0.5 rounded-full ${colors.bg} ${colors.text}`}>
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <span className={`font-body font-bold text-lg flex-shrink-0 ${colors.text}`}>
                    {item.price}
                  </span>
                </div>
                <p className="font-body text-sm text-kika-warm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}

            {/* Allergens note */}
            <p className="font-body text-xs text-kika-warm/60 pt-2 px-1">
              Allergènes disponibles sur demande. Carte susceptible de changer selon les arrivages.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
