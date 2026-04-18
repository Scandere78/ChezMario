import type { Metadata } from "next";
import { Flourish, OliveBranch, img } from "@/components/Deco";

export const metadata: Metadata = {
  title: "Nous trouver — Chez Mario",
  description:
    "58 rue Léon Dessoyer, 78100 Saint-Germain-en-Laye. Téléphone 01 30 82 25 14. Ouvert du mardi au dimanche."
};

export default function ContactPage() {
  return (
    <>
      {/* ══════════ EN-TÊTE ══════════ */}
      <section className="relative overflow-hidden bg-braise pt-44 pb-20">
        <div className="chandelle absolute inset-0 opacity-60" />
        <div className="atre absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-[1640px] px-8 text-center md:px-14">
          <p
            className="reveal-up font-display italic text-[12px] uppercase tracking-[0.45em] text-ocre"
            style={{ animationDelay: "0.05s" }}
          >
            Nous trouver
          </p>
          <h1
            className="reveal-up mt-4 font-display text-creme"
            style={{
              fontSize: "clamp(3rem, 8vw, 8rem)",
              fontVariationSettings: "'opsz' 144, 'SOFT' 70, 'wght' 300",
              lineHeight: 0.9,
              letterSpacing: "-0.02em",
              animationDelay: "0.2s"
            }}
          >
            Venez nous <span className="italic text-ocre">rendre visite.</span>
          </h1>
          <OliveBranch className="mx-auto mt-10 h-6 w-80 text-olive" />
        </div>
      </section>

      {/* ══════════ INFOS ══════════ */}
      <section className="relative overflow-hidden bg-braise pb-32 text-creme">
        <div className="chandelle absolute inset-0 opacity-30" />
        <div className="relative mx-auto grid max-w-[1640px] grid-cols-12 gap-12 px-8 md:px-14">
          <div className="col-span-12 md:col-span-6 scroll-fade">
            <p className="font-body text-lg leading-relaxed text-creme/75">
              Sur place, à emporter ou en retrait au pas de porte. Le plus simple :
              un coup de fil, et votre table (ou votre pizza) vous attend.
            </p>

            <Flourish className="my-10" justify="start" />

            <div className="space-y-7 font-body">
              <InfoLine label="Adresse" value="58 rue Léon Dessoyer" sub="78100 Saint-Germain-en-Laye" />
              <InfoLine
                label="Téléphone"
                value={
                  <a href="tel:+33130822514" className="text-ocre ink-link">
                    01 30 82 25 14
                  </a>
                }
              />
              <InfoLine label="Horaires" value="Mardi — Dimanche" sub="Service midi & soir · Fermé le lundi" />
              <InfoLine label="Services" value="Sur place · À emporter · Retrait au pas de porte" />
              <InfoLine label="Fourchette" value="€€ — plats de 12 à 22,50 €" />
              <InfoLine label="Type" value="Restaurant italien · Pizzeria" />
            </div>

            <div className="mt-12 flex flex-wrap gap-4">
              <a
                href="tel:+33130822514"
                className="inline-flex items-center gap-3 bg-ocre px-8 py-4 font-display text-[12px] uppercase tracking-[0.3em] text-nuit transition-all hover:bg-terracotta hover:text-ivoire"
              >
                Appeler le restaurant
                <span>→</span>
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=58+rue+Leon+Dessoyer+Saint-Germain-en-Laye"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 border border-creme/30 px-8 py-4 font-display text-[12px] uppercase tracking-[0.3em] text-creme hover:border-ocre hover:text-ocre"
              >
                Itinéraire Google
              </a>
            </div>
          </div>

          <div className="col-span-12 md:col-span-6 scroll-rise">
            <div className="img-card relative h-full min-h-[460px] overflow-hidden border border-ocre/20">
              <img
                src={img.margherita}
                alt="Pizza margherita au feu de bois"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-nuit/85 via-nuit/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-10">
                <p className="font-script text-5xl text-ocre leading-none">Benvenuti</p>
                <p className="mt-3 font-display italic text-xl text-creme">
                  chez Mario — en plein cœur de Saint-Germain-en-Laye.
                </p>
              </div>
              <div className="absolute top-6 right-6 border border-ocre/40 bg-nuit/70 px-4 py-3 text-right backdrop-blur">
                <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-ocre">Service</p>
                <p className="font-display italic text-lg text-creme">12h — 14h30 · 19h — 22h30</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ PLAN ══════════ */}
      <section className="relative overflow-hidden bg-nuit py-20">
        <div className="mx-auto max-w-[1640px] px-8 md:px-14">
          <div className="relative overflow-hidden border border-ocre/20 scroll-rise">
            <iframe
              title="Plan du restaurant Chez Mario"
              src="https://www.google.com/maps?q=58+rue+L%C3%A9on+Dessoyer,+78100+Saint-Germain-en-Laye&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[420px] w-full grayscale-[40%] contrast-[0.95] saturate-[1.1]"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function InfoLine({
  label,
  value,
  sub
}: {
  label: string;
  value: React.ReactNode;
  sub?: string;
}) {
  return (
    <div className="flex items-start gap-6 border-t border-creme/15 pt-5">
      <span className="min-w-[110px] font-mono text-[10px] uppercase tracking-[0.3em] text-ocre/90">
        {label}
      </span>
      <div className="font-display text-xl text-creme leading-tight">
        {value}
        {sub && <div className="mt-1 font-body text-sm italic text-creme/60">{sub}</div>}
      </div>
    </div>
  );
}
