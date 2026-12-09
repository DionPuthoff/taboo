import { ReactNode } from "react";

/** Hand-drawn underline flourish. */
export function Swash({ width = 230, className = "" }: { width?: number; className?: string }) {
  return (
    <svg
      width={width}
      height={(width * 30) / 286}
      viewBox="0 0 286 30"
      aria-hidden
      className={`inked mx-auto block ${className}`}
    >
      <g fill="none" stroke="#3a2112" strokeWidth={2.4} strokeLinecap="round">
        <path d="M14 14 C80 24 160 4 236 10 C258 12 270 16 268 22 C266 28 256 27 256 21 C256 17 261 16 263 18" />
        <path d="M14 14 C9 13 6 10 9 8" />
      </g>
    </svg>
  );
}

export function StarDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`inked flex items-center justify-center gap-2 ${className}`} aria-hidden>
      <span className="h-0.5 w-10 bg-ink" />
      <svg width={16} height={16} viewBox="0 0 24 24">
        <polygon
          points="12,1.5 14.9,8.6 22.5,9.2 16.7,14.1 18.5,21.6 12,17.6 5.5,21.6 7.3,14.1 1.5,9.2 9.1,8.6"
          fill="#3a2112"
        />
      </svg>
      <span className="h-0.5 w-10 bg-ink" />
    </div>
  );
}

/** Small-caps label between two short ink rules. */
export function InkRule({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`ink-rule inked m-0 font-sc font-extrabold tracking-[0.18em] ${className}`}>{children}</p>;
}

const STAR_POINTS = "50,6 62,29.2 88.1,28 74,50 88.1,72 62,70.8 50,94 38,70.8 11.9,72 26,50 11.9,28 38,29.2";
const STAR_TIPS: [number, number][] = [
  [50, 6],
  [88.1, 28],
  [88.1, 72],
  [50, 94],
  [11.9, 72],
  [11.9, 28],
];

/** Engraved sheriff's badge with a short label in the middle. */
export function InkStar({ size = 82, label, fontSize = 22 }: { size?: number; label: string; fontSize?: number }) {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden className="absolute inset-0">
        <defs>
          <pattern id="inkstar-hatch" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="3" stroke="#3a2112" strokeWidth={0.7} />
          </pattern>
        </defs>
        <polygon points={STAR_POINTS} fill="#ead3a4" stroke="#3a2112" strokeWidth={2.4} strokeLinejoin="round" />
        <polygon points={STAR_POINTS} fill="url(#inkstar-hatch)" opacity={0.55} />
        <g fill="#ead3a4" stroke="#3a2112" strokeWidth={2}>
          {STAR_TIPS.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={4.5} />
          ))}
        </g>
        <circle cx="50" cy="50" r="20" fill="#f1dfb8" stroke="#3a2112" strokeWidth={2} />
        <circle cx="50" cy="50" r="16.5" fill="none" stroke="#3a2112" strokeWidth={0.8} strokeDasharray="1.6 1.8" />
      </svg>
      <span
        className="absolute inset-0 flex items-center justify-center font-rye text-ink"
        style={{ fontSize }}
      >
        {label}
      </span>
    </div>
  );
}

const SMALL_STAR =
  "50,6 62,29.2 88.1,28 74,50 88.1,72 62,70.8 50,94 38,70.8 11.9,72 26,50 11.9,28 38,29.2";

/** Red sheriff-star badge with a check, pinned to selected deck tiles. */
export function CheckBadge() {
  return (
    <svg
      width={30}
      height={30}
      viewBox="0 0 100 100"
      aria-hidden
      className="absolute -right-2.5 -top-[11px]"
      style={{ filter: "drop-shadow(0 2px 1px rgba(40,20,8,.4))" }}
    >
      <polygon points={SMALL_STAR} fill="#a83526" stroke="#5a1a12" strokeWidth={5} strokeLinejoin="round" />
      <path d="M35 51 L46 62 L66 40" fill="none" stroke="#fff3df" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Two-letter team initials for badges. */
export function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return name.trim().slice(0, 2).toUpperCase() || "??";
}
