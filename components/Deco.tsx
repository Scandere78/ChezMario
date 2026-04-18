/* Décors partagés — server components */

export function OliveBranch({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 40" className={className} aria-hidden="true">
      <path d="M4 20 Q 80 20 156 20" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      {[18, 40, 62, 84, 106, 128].map((x, i) => (
        <g key={i} opacity={0.85}>
          <ellipse cx={x} cy={14} rx="7" ry="2.6" fill="currentColor" opacity="0.55" transform={`rotate(-22 ${x} 14)`} />
          <ellipse cx={x + 6} cy={26} rx="7" ry="2.6" fill="currentColor" opacity="0.55" transform={`rotate(22 ${x + 6} 26)`} />
        </g>
      ))}
      <circle cx="80" cy="20" r="2.5" fill="currentColor" />
    </svg>
  );
}

export function Flourish({
  className = "",
  justify = "center"
}: {
  className?: string;
  justify?: "start" | "center";
}) {
  return (
    <div
      className={`flex items-center gap-6 text-ocre ${
        justify === "center" ? "justify-center" : "justify-start"
      } ${className}`}
    >
      <span className="h-px w-20 bg-ocre/40" />
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" fill="currentColor" />
      </svg>
      <span className="h-px w-20 bg-ocre/40" />
    </div>
  );
}

export function IconTakeaway({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M10 18 h28 l-3 22 a3 3 0 0 1 -3 3 h-16 a3 3 0 0 1 -3 -3 z" />
      <path d="M16 18 V14 a8 8 0 0 1 16 0 v4" />
      <path d="M20 26 v8 M28 26 v8" opacity="0.5" />
    </svg>
  );
}

export function IconDineIn({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="24" cy="24" r="14" />
      <circle cx="24" cy="24" r="6" />
      <path d="M6 24 h6 M36 24 h6" />
    </svg>
  );
}

export function IconDoor({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="14" y="8" width="20" height="32" rx="1" />
      <circle cx="29" cy="24" r="1.2" fill="currentColor" />
      <path d="M10 40 h28" />
    </svg>
  );
}

/* Photos libres de droits — Unsplash */
export const img = {
  hero: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=2400&q=90&auto=format&fit=crop",
  pizza: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=1400&q=80&auto=format&fit=crop",
  pasta: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=1400&q=80&auto=format&fit=crop",
  tiramisu: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=1400&q=80&auto=format&fit=crop",
  oven: "https://images.unsplash.com/photo-1593504049359-74330189a345?w=1400&q=80&auto=format&fit=crop",
  antipasti: "https://images.unsplash.com/photo-1544025162-d76694265947?w=1400&q=80&auto=format&fit=crop",
  wine: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1400&q=80&auto=format&fit=crop",
  margherita: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=1400&q=80&auto=format&fit=crop",
  carbonara: "https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?w=1400&q=80&auto=format&fit=crop",
  espresso: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=1400&q=80&auto=format&fit=crop",
  dough: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=1400&q=80&auto=format&fit=crop"
};
