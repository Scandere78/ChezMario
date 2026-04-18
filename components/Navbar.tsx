"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "La Maison" },
  { href: "/carte", label: "La Carte" },
  { href: "/galerie", label: "Galerie" },
  { href: "/contact", label: "Nous trouver" }
];

function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="nav-mono" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e3b454" />
          <stop offset="1" stopColor="#d76a45" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill="none" stroke="url(#nav-mono)" strokeWidth="1.2" />
      <circle cx="32" cy="32" r="25" fill="none" stroke="url(#nav-mono)" strokeWidth="0.5" strokeDasharray="2 3" />
      <path
        d="M22 22 C 16 26, 16 38, 22 42 M 22 22 C 26 20, 30 22, 30 22"
        fill="none"
        stroke="url(#nav-mono)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M34 42 L34 22 L40 34 L46 22 L46 42"
        fill="none"
        stroke="url(#nav-mono)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close mobile sheet on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || pathname !== "/"
          ? "bg-nuit/85 backdrop-blur-xl border-b border-ocre/20 shadow-[0_2px_30px_rgba(0,0,0,0.5)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-24 max-w-[1640px] items-center justify-between px-8 md:px-14">
        <Link href="/" className="group flex items-center gap-4">
          <Monogram className="h-12 w-12 transition-transform duration-700 group-hover:rotate-[360deg]" />
          <div className="leading-none">
            <div className="font-script text-4xl text-ocre">Chez Mario</div>
            <div className="mt-1 font-display text-[10px] uppercase tracking-[0.42em] text-creme/70">
              Trattoria · Pizzeria
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-10 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`font-display text-[13px] uppercase tracking-[0.24em] ink-link transition-colors ${
                isActive(l.href) ? "text-ocre" : "text-creme/80 hover:text-ocre"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="tel:+33130822514"
            className="font-display italic text-base text-creme/75 hover:text-ocre"
          >
            01 30 82 25 14
          </a>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 bg-terracotta px-6 py-3 font-display text-[11px] uppercase tracking-[0.28em] text-ivoire transition-all hover:bg-tomate"
          >
            Nous trouver
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="menu"
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 border border-creme/30 lg:hidden"
        >
          <span className={`h-px w-5 bg-creme transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`} />
          <span className={`h-px w-5 bg-creme transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
        </button>
      </div>

      <div
        className={`overflow-hidden border-t border-ocre/15 bg-cafe/95 backdrop-blur-xl transition-[max-height] duration-500 lg:hidden ${
          open ? "max-h-[460px]" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col px-8 py-8">
          {links.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className="flex items-baseline justify-between border-b border-creme/10 py-4 font-display text-2xl text-creme"
            >
              <span className="flex items-center gap-4">
                <span className="font-mono text-[10px] text-ocre">0{i + 1}</span>
                {l.label}
              </span>
              <span className="text-ocre">→</span>
            </Link>
          ))}
          <a
            href="tel:+33130822514"
            className="mt-6 bg-terracotta px-6 py-4 text-center font-display text-[12px] uppercase tracking-[0.3em] text-ivoire"
          >
            01 30 82 25 14
          </a>
        </nav>
      </div>
    </header>
  );
}
