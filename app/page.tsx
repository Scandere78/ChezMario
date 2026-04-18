import Link from "next/link";
import { Flourish, OliveBranch, IconDineIn, IconTakeaway, IconDoor, img } from "@/components/Deco";

export default function Home() {
  return (
    <>
      {/* ══════════ HERO ══════════ */}
      <section className="vignette relative min-h-[100svh] overflow-hidden bg-obsidien">
        <div className="absolute inset-0">
          <img
            src={img.hero}
            alt="Pizza italienne au feu de bois"
            className="h-full w-full object-cover parallax-up opacity-85"
            style={{ filter: "contrast(1.08) saturate(1.15) brightness(0.78)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidien/60 via-obsidien/50 to-obsidien" />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidien via-obsidien/30 to-transparent" />
          <div className="chandelle absolute inset-0 opacity-70" />
          <div className="atre absolute inset-0 opacity-50" />
        </div>

        {/* cadre or fin */}
        <div className="pointer-events-none absolute inset-6 z-20 border border-ocre/15 md:inset-10" />
        <div className="pointer-events-none absolute left-10 top-10 z-20 hidden h-16 w-16 border-l border-t border-ocre/40 md:block" />
        <div className="pointer-events-none absolute right-10 top-10 z-20 hidden h-16 w-16 border-r border-t border-ocre/40 md:block" />
        <div className="pointer-events-none absolute left-10 bottom-24 z-20 hidden h-16 w-16 border-l border-b border-ocre/40 md:block" />
        <div className="pointer-events-none absolute right-10 bottom-24 z-20 hidden h-16 w-16 border-r border-b border-ocre/40 md:block" />

        {/* décors flottants */}
        <svg aria-hidden className="drift absolute left-[4%] top-[22%] h-10 w-10 text-ocre/50 hidden md:block">
          <path d="M20 4 L22 18 L36 20 L22 22 L20 36 L18 22 L4 20 L18 18 Z" fill="currentColor" />
        </svg>
        <svg aria-hidden className="float-slow absolute right-[5%] top-[18%] h-10 w-10 text-terracotta/60 hidden md:block">
          <path d="M20 4 L22 18 L36 20 L22 22 L20 36 L18 22 L4 20 L18 18 Z" fill="currentColor" />
        </svg>

        <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-[1640px] grid-cols-12 items-center gap-10 px-8 pt-32 pb-28 md:px-14">
          <div className="col-span-12 text-center md:text-left md:col-span-11 md:col-start-1">
            <div
              className="reveal-up flex items-center justify-center gap-5 md:justify-start"
              style={{ animationDelay: "0.05s" }}
            >
              <span className="h-px w-16 bg-ocre/60" />
              <span className="font-display italic text-[11px] uppercase tracking-[0.55em] text-ocre">
                Est. · Tradizione Italiana
              </span>
              <span className="h-px w-16 bg-ocre/60" />
            </div>

            <h1
              className="reveal-up font-script mt-6 leading-[0.82]"
              style={{
                fontSize: "clamp(5rem, 14vw, 13rem)",
                animationDelay: "0.2s",
                background: "linear-gradient(180deg, #f4d06a 0%, #e06a3c 65%, #7a1e12 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                filter: "drop-shadow(0 4px 50px rgba(224,106,60,0.35))"
              }}
            >
              Chez Mario
            </h1>

            <h2
              className="h-black reveal-up mt-8"
              style={{
                fontSize: "clamp(2.6rem, 7vw, 6rem)",
                animationDelay: "0.45s"
              }}
            >
              TRATTORIA <em>&</em> PIZZERIA
            </h2>

            <div
              className="reveal-up mt-5 flex items-center justify-center gap-4 md:justify-start"
              style={{ animationDelay: "0.55s" }}
            >
              <span className="h-px w-10 bg-creme/40" />
              <span className="font-display italic text-lg text-creme/70 md:text-2xl">
                Saint-Germain-en-Laye · depuis toujours
              </span>
              <span className="h-px w-10 bg-creme/40" />
            </div>

            <p
              className="reveal-up mx-auto mt-10 max-w-2xl font-body text-lg leading-[1.75] text-creme/80 md:mx-0 md:text-xl"
              style={{ animationDelay: "0.7s" }}
            >
              Pizzas au feu de bois, pâtes <em className="text-ocre">fatte a mano</em>, vins
              choisis. Une cuisine italienne <span className="italic">généreuse et sincère</span>,
              servie du mardi au dimanche au cœur de la ville royale.
            </p>

            <div
              className="reveal-up mt-12 flex flex-wrap items-center justify-center gap-4 md:justify-start"
              style={{ animationDelay: "0.9s" }}
            >
              <Link
                href="/carte"
                className="btn-or group inline-flex items-center gap-3 px-10 py-5 font-display text-[11px] uppercase tracking-[0.35em]"
              >
                <span className="relative z-10">Voir la carte</span>
                <span className="relative z-10 transition-transform group-hover:translate-x-1">→</span>
              </Link>
              <a
                href="tel:+33130822514"
                className="btn-ghost group inline-flex items-center gap-3 px-10 py-5 font-display text-[11px] uppercase tracking-[0.35em]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3 5 Q 3 3 5 3 h3 l2 5 l-3 2 q 2 5 7 7 l 2 -3 l 5 2 v 3 q 0 2 -2 2 C 10 21 3 14 3 5 Z" />
                </svg>
                01 30 82 25 14
              </a>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 border-t border-ocre/20 bg-obsidien/90 backdrop-blur-xl">
          <div className="mx-auto flex max-w-[1640px] flex-wrap items-center justify-between gap-4 px-8 py-5 font-display text-[11px] tracking-[0.32em] text-creme/80 md:px-14">
            <span className="flex items-center gap-3">
              <span className="flicker h-1.5 w-1.5 rounded-full bg-ocre shadow-[0_0_12px_rgba(240,197,88,0.9)]" />
              <span className="uppercase">Mardi — Dimanche</span>
            </span>
            <span className="hidden items-center gap-2 uppercase md:flex">
              58 rue Léon Dessoyer · 78100 Saint-Germain-en-Laye
            </span>
            <span className="flex items-center gap-5 uppercase">
              <span className="hidden sm:inline text-ocre">Al forno a legna</span>
              <span className="hidden sm:inline text-ocre/60">·</span>
              <span>Trattoria</span>
              <span className="text-ocre/60">·</span>
              <span className="text-ocre">€€</span>
            </span>
          </div>
        </div>
      </section>

      {/* ══════════ SERVICES ══════════ */}
      <section className="relative bg-obsidien py-24 border-y border-ocre/10">
        <div className="mx-auto max-w-[1640px] px-8 md:px-14">
          <div className="grid grid-cols-1 gap-px bg-ocre/10 md:grid-cols-3">
            {[
              { Icon: IconDineIn, title: "Sur place", text: "Tables dressées, ambiance tamisée — l'Italie à votre table." },
              { Icon: IconTakeaway, title: "À emporter", text: "Toute la carte à emporter — commandez par téléphone." },
              { Icon: IconDoor, title: "Retrait au pas de porte", text: "Service rapide, sans descendre de voiture." }
            ].map(({ Icon, title, text }) => (
              <div key={title} className="group flex items-start gap-6 bg-obsidien p-10 scroll-rise transition-colors hover:bg-cafe">
                <Icon className="h-12 w-12 shrink-0 text-ocre transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-110" />
                <div>
                  <h3 className="font-black text-2xl font-extrabold tracking-tight text-creme">
                    {title}
                  </h3>
                  <p className="mt-2 font-body text-base italic text-creme/60">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ MARQUEE ══════════ */}
      <div className="relative overflow-hidden border-y border-ocre/30 bg-gradient-to-r from-brique via-tomate to-brique py-8 text-ivoire">
        <div className="absolute inset-0 bg-[radial-gradient(100%_100%_at_50%_50%,transparent,rgba(0,0,0,0.4))]" />
        <div className="marquee-track relative flex w-max whitespace-nowrap">
          {[...Array(2)].flatMap((_, k) =>
            [
              "Fatto a mano",
              "Farine T00",
              "San Marzano",
              "Bufala Campana",
              "Four à bois",
              "Olio d'oliva",
              "Basilico fresco",
              "Vini d'Italia",
              "Benvenuti"
            ].map((w, i) => (
              <span
                key={`${k}-${i}`}
                className="mx-10 flex items-center gap-10 font-black italic"
                style={{ fontSize: "clamp(1.8rem, 3.6vw, 3.2rem)", fontWeight: 900 }}
              >
                {w}
                <span className="text-ocre">✦</span>
              </span>
            ))
          )}
        </div>
      </div>

      {/* ══════════ MAISON ══════════ */}
      <section className="relative bg-obsidien py-32 md:py-40 overflow-hidden">
        <div className="chandelle absolute inset-0 opacity-50" />
        <div className="absolute -left-40 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-tomate/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-[1640px] grid-cols-12 items-center gap-14 px-8 md:px-14">
          <div className="col-span-12 md:col-span-5 scroll-rise">
            <div className="relative">
              <div className="img-card overflow-hidden ring-1 ring-ocre/20">
                <img
                  src={img.oven}
                  alt="Four à bois en cuisine italienne"
                  className="h-[560px] w-full object-cover"
                  style={{ filter: "contrast(1.1) saturate(1.1) brightness(0.9)" }}
                />
              </div>
              <div className="img-card absolute -bottom-14 -right-10 hidden w-60 overflow-hidden border-[10px] border-obsidien shadow-[0_30px_60px_-10px_rgba(0,0,0,0.9)] md:block ring-1 ring-ocre/30">
                <img
                  src={img.antipasti}
                  alt="Antipasti italiens"
                  className="h-72 w-full object-cover"
                />
              </div>
              <OliveBranch className="float-slow absolute -left-10 top-10 h-8 w-56 text-olive" />
            </div>
          </div>

          <div className="col-span-12 md:col-span-6 md:col-start-7 scroll-fade">
            <span className="font-display italic text-[11px] uppercase tracking-[0.5em] text-ocre">
              — La Maison
            </span>
            <h2
              className="h-black mt-6"
              style={{ fontSize: "clamp(2.6rem, 6vw, 5.5rem)" }}
            >
              UNE TABLE
              <br />
              <em>italienne</em>
              <br />
              <span className="text-creme/80">SANS DÉTOUR.</span>
            </h2>

            <Flourish className="my-10" justify="start" />

            <p className="font-body text-lg leading-[1.8] text-creme/75 md:text-xl">
              Situé en plein cœur de Saint-Germain-en-Laye, notre restaurant vous accueille du
              mardi au dimanche dans une ambiance familiale. Pizzas cuites au feu de bois, pâtes
              fraîches, viandes et poissons — une cuisine généreuse qui fait honneur à la
              tradition italienne.
            </p>

            <div className="mt-12 grid grid-cols-2 gap-8">
              <div className="border-t border-ocre/30 pt-5">
                <p className="font-display italic text-3xl text-ocre">Fatto</p>
                <p className="font-display text-2xl text-creme">a mano</p>
                <p className="mt-2 font-body text-sm text-creme/60">Tout est préparé sur place, chaque jour.</p>
              </div>
              <div className="border-t border-ocre/30 pt-5">
                <p className="font-display italic text-3xl text-ocre">Al forno</p>
                <p className="font-display text-2xl text-creme">a legna</p>
                <p className="mt-2 font-body text-sm text-creme/60">Pizzas cuites au feu de bois.</p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/carte"
                className="btn-or group inline-flex items-center gap-3 px-8 py-4 font-display text-[11px] uppercase tracking-[0.35em]"
              >
                <span className="relative z-10">Découvrir la carte</span>
                <span className="relative z-10 transition-transform group-hover:translate-x-1">→</span>
              </Link>
              <Link
                href="/galerie"
                className="btn-ghost inline-flex items-center gap-3 px-8 py-4 font-display text-[11px] uppercase tracking-[0.35em]"
              >
                Voir la galerie
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ CTA FINAL ══════════ */}
      <section className="relative overflow-hidden bg-obsidien py-32 border-t border-ocre/20">
        <div className="chandelle absolute inset-0 opacity-70" />
        <div className="atre absolute inset-0 opacity-55" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ocre to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-ocre/60 to-transparent" />
        <div className="relative mx-auto max-w-[1640px] px-8 text-center md:px-14 scroll-fade">
          <div className="flex items-center justify-center gap-5">
            <span className="h-px w-16 bg-ocre/60" />
            <span className="font-display italic text-[11px] uppercase tracking-[0.55em] text-ocre">
              Réservation
            </span>
            <span className="h-px w-16 bg-ocre/60" />
          </div>

          <h2
            className="h-black mx-auto mt-8 max-w-5xl"
            style={{ fontSize: "clamp(2.4rem, 6vw, 5.5rem)" }}
          >
            UN COUP DE FIL,
            <br />
            <em>votre table vous attend.</em>
          </h2>

          <p className="mx-auto mt-8 max-w-xl font-body italic text-lg text-creme/70">
            Nous vous accueillons du mardi au dimanche, midi et soir.
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <a
              href="tel:+33130822514"
              className="btn-or group inline-flex items-center gap-3 px-10 py-5 font-display text-[11px] uppercase tracking-[0.35em]"
            >
              <svg viewBox="0 0 24 24" className="relative z-10 h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M3 5 Q 3 3 5 3 h3 l2 5 l-3 2 q 2 5 7 7 l 2 -3 l 5 2 v 3 q 0 2 -2 2 C 10 21 3 14 3 5 Z" />
              </svg>
              <span className="relative z-10">01 30 82 25 14</span>
            </a>
            <Link
              href="/contact"
              className="btn-ghost inline-flex items-center gap-3 px-10 py-5 font-display text-[11px] uppercase tracking-[0.35em]"
            >
              Infos & itinéraire
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
