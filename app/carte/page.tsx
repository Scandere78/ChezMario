import type { Metadata } from "next";
import Link from "next/link";
import { menu, type Dish } from "@/lib/menu";
import { Flourish, OliveBranch } from "@/components/Deco";

export const metadata: Metadata = {
  title: "La Carte — Chez Mario",
  description:
    "La carte complète de Chez Mario : entrées, pizzas au feu de bois, pâtes fraîches, viandes, poissons, desserts maison."
};

export default function CartePage() {
  return (
    <>
      {/* ══════════ EN-TÊTE ══════════ */}
      <section className="relative overflow-hidden bg-nuit pt-44 pb-20">
        <div className="chandelle absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-[1640px] px-8 text-center md:px-14">
          <p className="reveal-up font-display italic text-[12px] uppercase tracking-[0.45em] text-ocre"
             style={{ animationDelay: "0.05s" }}>
            Chez Mario
          </p>
          <h1
            className="reveal-up mt-4 font-display text-creme"
            style={{
              fontSize: "clamp(3.5rem, 10vw, 10rem)",
              fontVariationSettings: "'opsz' 144, 'SOFT' 80, 'wght' 300",
              lineHeight: 0.85,
              letterSpacing: "-0.025em",
              animationDelay: "0.2s"
            }}
          >
            Il <span className="italic text-terracotta">menu</span>
          </h1>
          <p className="reveal-up mx-auto mt-8 max-w-xl font-body text-base italic text-creme/70"
             style={{ animationDelay: "0.4s" }}>
            Une sélection qui change au rythme des saisons. Prix nets, service compris.
          </p>
          <OliveBranch className="mx-auto mt-10 h-6 w-80 text-olive" />

          {/* ancres de section */}
          <nav className="mt-14 flex flex-wrap items-center justify-center gap-3">
            {menu.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="border border-ocre/30 px-4 py-2 font-display text-[11px] uppercase tracking-[0.28em] text-creme/80 transition-all hover:border-ocre hover:bg-ocre/10 hover:text-ocre"
              >
                {s.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* ══════════ SECTIONS MENU ══════════ */}
      <section className="relative bg-nuit pb-32">
        <div className="mx-auto max-w-[1640px] px-8 md:px-14">
          <div className="space-y-28">
            {menu.map((s) => (
              <div key={s.id} id={s.id} className="grid grid-cols-12 gap-10 scroll-rise">
                <div className="col-span-12 md:col-span-4">
                  <div className="md:sticky md:top-32">
                    <div
                      className="font-display italic text-terracotta leading-none"
                      style={{ fontSize: "clamp(6rem, 10vw, 11rem)" }}
                    >
                      {s.roman}
                    </div>
                    <div className="mt-6 h-px w-20 bg-ocre/50" />
                    <h2
                      className="mt-7 font-display text-creme"
                      style={{
                        fontSize: "clamp(2rem, 3vw, 3rem)",
                        fontVariationSettings: "'opsz' 144, 'SOFT' 80, 'wght' 300",
                        lineHeight: 1
                      }}
                    >
                      {s.title}
                    </h2>
                    {s.subtitle && (
                      <p className="mt-4 font-body text-base italic text-creme/60">{s.subtitle}</p>
                    )}
                  </div>
                </div>

                <div className="col-span-12 md:col-span-8">
                  <div className={s.items.length > 10 ? "grid grid-cols-1 gap-x-16 lg:grid-cols-2" : ""}>
                    {s.items.map((it) => (
                      <MenuRow key={it.name} dish={it} />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Flourish className="mt-24" />
          <p className="mt-8 text-center font-body text-xs italic text-creme/50">
            Liste des allergènes disponible sur demande · Prix nets · Service compris
          </p>

          <div className="mt-16 flex flex-wrap items-center justify-center gap-4">
            <a
              href="tel:+33130822514"
              className="inline-flex items-center gap-3 bg-ocre px-8 py-4 font-display text-[12px] uppercase tracking-[0.3em] text-nuit hover:bg-terracotta hover:text-ivoire"
            >
              Commander · 01 30 82 25 14
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 border border-creme/30 px-8 py-4 font-display text-[12px] uppercase tracking-[0.3em] text-creme hover:border-ocre hover:text-ocre"
            >
              Nous trouver
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function MenuRow({ dish }: { dish: Dish }) {
  return (
    <div className="group flex items-baseline gap-3 border-b border-creme/12 py-6 transition-colors hover:bg-bois/40">
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-3">
          <h3
            className="font-display text-creme transition-colors group-hover:text-ocre"
            style={{
              fontSize: "clamp(1.2rem, 1.5vw, 1.45rem)",
              fontVariationSettings: "'opsz' 144, 'SOFT' 100, 'wght' 400"
            }}
          >
            {dish.name}
          </h3>
          {dish.tag === "signature" && <Badge label="Signature" tone="terracotta" />}
          {dish.tag === "vegetarien" && <Badge label="Végétarien" tone="olive" />}
        </div>
        {dish.desc && (
          <p className="mt-1.5 font-body text-[15px] italic text-creme/55">{dish.desc}</p>
        )}
      </div>
      <span className="leader" />
      <span className="font-display text-ocre" style={{ fontSize: "1.3rem", letterSpacing: "0.01em" }}>
        {dish.price}
        <span className="ml-1 text-ocre/70 text-sm">€</span>
      </span>
    </div>
  );
}

function Badge({ label, tone }: { label: string; tone: "terracotta" | "olive" }) {
  const cls =
    tone === "terracotta"
      ? "border-terracotta/60 text-terracotta"
      : "border-olive/70 text-olive";
  return (
    <span
      className={`whitespace-nowrap border ${cls} px-2 py-[2px] font-mono text-[8px] uppercase tracking-[0.25em]`}
    >
      {label}
    </span>
  );
}
