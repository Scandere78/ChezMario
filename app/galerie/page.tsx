import type { Metadata } from "next";
import Link from "next/link";
import { Flourish, OliveBranch, img } from "@/components/Deco";

export const metadata: Metadata = {
  title: "Galerie — Chez Mario",
  description: "Quelques plaisirs de la maison : pizzas, pâtes, desserts, cave italienne."
};

const plates = [
  { src: img.margherita, title: "Pizza Margherita", italic: "al forno a legna", cls: "md:col-span-7 md:row-span-2 aspect-[4/5]" },
  { src: img.pasta, title: "Pâtes fraîches", italic: "al dente", cls: "md:col-span-5 aspect-[4/3]" },
  { src: img.tiramisu, title: "Tiramisu maison", italic: "dolce vita", cls: "md:col-span-5 aspect-[4/3]" },
  { src: img.wine, title: "Vini d'Italia", italic: "alla nostra salute", cls: "md:col-span-6 aspect-[4/3]" },
  { src: img.antipasti, title: "Antipasti", italic: "un piccolo assaggio", cls: "md:col-span-6 aspect-[4/3]" },
  { src: img.carbonara, title: "Carbonara", italic: "alla romana", cls: "md:col-span-4 aspect-[4/5]" },
  { src: img.dough, title: "La pâte", italic: "72 ore di lievitazione", cls: "md:col-span-4 aspect-[4/5]" },
  { src: img.espresso, title: "L'espresso", italic: "per finire", cls: "md:col-span-4 aspect-[4/5]" }
];

export default function GaleriePage() {
  return (
    <>
      {/* ══════════ EN-TÊTE ══════════ */}
      <section className="relative overflow-hidden bg-cafe pt-44 pb-20">
        <div className="atre absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-[1640px] px-8 text-center md:px-14">
          <p
            className="reveal-up font-display italic text-[12px] uppercase tracking-[0.45em] text-ocre"
            style={{ animationDelay: "0.05s" }}
          >
            Chez Mario
          </p>
          <h1
            className="reveal-up mt-4 font-display text-creme"
            style={{
              fontSize: "clamp(3.5rem, 9vw, 9rem)",
              fontVariationSettings: "'opsz' 144, 'SOFT' 80, 'wght' 300",
              lineHeight: 0.88,
              letterSpacing: "-0.025em",
              animationDelay: "0.2s"
            }}
          >
            La <span className="italic text-terracotta">galerie</span>
          </h1>
          <p
            className="reveal-up mx-auto mt-8 max-w-xl font-body text-base italic text-creme/70"
            style={{ animationDelay: "0.4s" }}
          >
            Quelques plaisirs de la maison, saisis au fil des services.
          </p>
          <OliveBranch className="mx-auto mt-10 h-6 w-80 text-olive" />
        </div>
      </section>

      {/* ══════════ GRILLE ══════════ */}
      <section className="relative bg-cafe pb-32">
        <div className="relative mx-auto max-w-[1640px] px-8 md:px-14">
          <div className="grid grid-cols-12 gap-6 md:gap-10">
            {plates.map((t, i) => (
              <figure
                key={i}
                className={`img-card col-span-12 relative overflow-hidden scroll-rise ${t.cls}`}
              >
                <img src={t.src} alt={t.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-nuit/90 via-nuit/20 to-transparent" />
                <figcaption className="absolute bottom-0 left-0 p-6 text-ivoire">
                  <p className="font-script text-4xl text-ocre">{t.italic}</p>
                  <p className="mt-1 font-display text-xl uppercase tracking-[0.12em]">{t.title}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <Flourish className="mt-20" />
          <p className="mt-8 text-center font-display italic text-creme/60">
            L'envie vous vient ? Découvrez <Link href="/carte" className="text-ocre ink-link">la carte</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
