import { ambianceFeatures, images } from "@/data/content";

const galleryItems = [
  {
    src: images.terrace,
    alt: "La terrasse de Da Kika",
    label: "La terrasse",
    span: "col-span-2 row-span-2",
  },
  {
    src: images.ambiance1,
    alt: "Ambiance soirée",
    label: "Soirée",
    span: "col-span-1 row-span-1",
  },
  {
    src: images.ambiance2,
    alt: "Cocktails Da Kika",
    label: "Cocktails",
    span: "col-span-1 row-span-1",
  },
  {
    src: images.ambiance3,
    alt: "Déjeuner en terrasse",
    label: "Midi",
    span: "col-span-1 row-span-1",
  },
  {
    src: images.ambiance4,
    alt: "Partager un repas",
    label: "Partager",
    span: "col-span-1 row-span-1",
  },
];

export function Ambiance() {
  return (
    <section id="ambiance" className="bg-kika-cream-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 pt-20 md:pt-28 pb-20 md:pb-28">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-body font-semibold tracking-[0.3em] uppercase text-kika-orange mb-5">
            <span className="w-6 h-px bg-kika-orange" />
            L'ambiance
          </span>
          <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-[1.1] text-kika-dark mb-5 text-balance">
            Un endroit qu'on a envie{" "}
            <em className="italic font-normal text-kika-dark/50">de retrouver.</em>
          </h2>
          <p className="font-body text-kika-warm text-base md:text-lg leading-relaxed">
            Da Kika c'est un état d'esprit autant qu'un restaurant. L'Italie
            qu'on aime — sans la nostalgie, avec beaucoup de vivant.
          </p>
        </div>

        {/* Gallery grid — desktop */}
        <div className="hidden md:grid grid-cols-4 grid-rows-2 gap-4 h-[520px] mb-16">
          {galleryItems.map((item, i) => (
            <div
              key={i}
              className={`${item.span} relative rounded-2xl overflow-hidden group cursor-pointer`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-kika-dark/0 group-hover:bg-kika-dark/30 transition-all duration-500" />
              <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                <span className="font-body text-sm font-semibold text-white tracking-wide px-3 py-1.5 rounded-full bg-kika-dark/50 backdrop-blur-sm">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Gallery — mobile horizontal scroll */}
        <div className="md:hidden flex gap-4 overflow-x-auto pb-4 -mx-5 px-5 mb-14 scrollbar-none snap-x snap-mandatory">
          {galleryItems.map((item, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-72 h-60 rounded-2xl overflow-hidden snap-start"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ambianceFeatures.map((feat) => (
            <div
              key={feat.title}
              className="bg-white rounded-2xl p-7 border border-kika-sand/60 hover:border-kika-sand hover:shadow-sm transition-all duration-300"
            >
              <span className="text-3xl mb-4 block">{feat.icon}</span>
              <h3 className="font-display text-xl font-semibold text-kika-dark mb-3">
                {feat.title}
              </h3>
              <p className="font-body text-sm text-kika-warm leading-relaxed">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Editorial quote */}
        <div className="mt-16 border-t border-kika-sand pt-14">
          <div className="max-w-3xl mx-auto text-center">
            <span className="font-display text-5xl text-kika-orange/20 leading-none">"</span>
            <p className="font-display text-xl md:text-3xl font-medium italic text-kika-dark/80 leading-snug text-balance px-4">
              On ne cherche pas à être le meilleur restaurant de Paris.
              Juste celui dont vous avez envie ce soir.
            </p>
            <span className="block font-body text-sm text-kika-warm mt-6 tracking-wide">
              — L'équipe Da Kika
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
