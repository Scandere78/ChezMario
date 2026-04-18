import Link from "next/link";
import { Flourish } from "./Deco";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-nuit pt-24 pb-10">
      <div className="atre absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-[1640px] px-8 md:px-14">
        <div className="pointer-events-none select-none text-center">
          <div
            className="font-script text-ocre/95 leading-[0.8]"
            style={{
              fontSize: "clamp(5rem, 18vw, 18rem)",
              textShadow: "0 4px 80px rgba(215,106,69,0.35)"
            }}
          >
            Grazie mille
          </div>
        </div>

        <Flourish className="mt-6" />

        <div className="mt-16 grid grid-cols-12 gap-10">
          <div className="col-span-12 md:col-span-5">
            <p className="font-display italic text-2xl text-ocre">Chez Mario</p>
            <p className="mt-4 font-body text-base text-creme/75">
              58 rue Léon Dessoyer
              <br />
              78100 Saint-Germain-en-Laye
            </p>
            <a
              href="tel:+33130822514"
              className="mt-4 block font-display italic text-xl text-creme ink-link"
            >
              01 30 82 25 14
            </a>
          </div>

          <div className="col-span-6 md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ocre">Navigation</p>
            <ul className="mt-4 space-y-2 font-display text-creme/75">
              <li><Link href="/" className="ink-link">La Maison</Link></li>
              <li><Link href="/carte" className="ink-link">La Carte</Link></li>
              <li><Link href="/galerie" className="ink-link">Galerie</Link></li>
              <li><Link href="/contact" className="ink-link">Nous trouver</Link></li>
            </ul>
          </div>

          <div className="col-span-6 md:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ocre">Services</p>
            <ul className="mt-4 space-y-2 font-display text-creme/75">
              <li>Sur place</li>
              <li>À emporter</li>
              <li>Retrait au pas de porte</li>
            </ul>
          </div>

          <div className="col-span-12 md:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ocre">Horaires</p>
            <ul className="mt-4 space-y-2 font-display text-creme/75">
              <li>Mardi — Dimanche</li>
              <li className="text-creme/55">Fermé le lundi</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-ocre/20 pt-8 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-creme/55 md:flex-row md:text-left">
          <span>© Chez Mario — Saint-Germain-en-Laye</span>
          <span className="flex items-center gap-3">
            <span>Restaurant italien</span>
            <span className="text-ocre">·</span>
            <span>Pizzeria</span>
            <span className="text-ocre">·</span>
            <span>€€</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
