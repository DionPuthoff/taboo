"use client";

type Icon = "back" | "home";

const ICONS: Record<Icon, string> = {
  back: "M25 14 L17 22 L25 30",
  home: "M13 22 L22 14 L31 22 M15 21 V31 H29 V21",
};

/** Small dark sign button used for Back and Home. */
export function SquareButton({
  icon,
  label,
  onClick,
  className = "",
}: {
  icon: Icon;
  label: string;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`absolute h-11 w-11 transition-transform active:scale-95 ${className}`}
      style={{ filter: "drop-shadow(0 2px 2px rgba(40,20,8,.35))" }}
    >
      <svg width={44} height={44} viewBox="0 0 44 44" aria-hidden>
        <defs>
          <linearGradient id={`sq-${icon}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#55331d" />
            <stop offset="100%" stopColor="#2e1a0d" />
          </linearGradient>
        </defs>
        <path
          d="M7 0 H37 A7 7 0 0 0 44 7 V37 A7 7 0 0 0 37 44 H7 A7 7 0 0 0 0 37 V7 A7 7 0 0 0 7 0 Z"
          fill={`url(#sq-${icon})`}
          stroke="#1c0f06"
          strokeWidth={2}
        />
        <path
          d={ICONS[icon]}
          fill="none"
          stroke="#f0dcb2"
          strokeWidth={icon === "back" ? 2.6 : 2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
