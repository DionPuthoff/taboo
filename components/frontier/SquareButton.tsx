"use client";

import { buzz } from "../../lib/haptics";

type Icon = "back" | "home" | "pause" | "sound" | "mute";

const ICONS: Record<Icon, string> = {
  back: "M25 14 L17 22 L25 30",
  home: "M13 22 L22 14 L31 22 M15 21 V31 H29 V21",
  pause: "M18 15 V29 M26 15 V29",
  sound: "M11 19 H16 L22 14 V30 L16 25 H11 Z M26 18.5 C28.2 20.5 28.2 23.5 26 25.5 M29.5 15.5 C33.5 19 33.5 25 29.5 28.5",
  mute: "M11 19 H16 L22 14 V30 L16 25 H11 Z M26.5 19 L33 25.5 M33 19 L26.5 25.5",
};

const SHAPE = "M7 0 H37 A7 7 0 0 0 44 7 V37 A7 7 0 0 0 37 44 H7 A7 7 0 0 0 0 37 V7 A7 7 0 0 0 7 0 Z";

/** Small dark sign button used for Back and Home; it sits proud of the paper and presses in. */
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
      onPointerDown={() => buzz(14)}
      aria-label={label}
      className={`group absolute h-[50px] w-11 touch-manipulation ${className}`}
      style={{ filter: "drop-shadow(0 4px 4px rgba(40,20,8,.35))" }}
    >
      <svg width={44} height={50} viewBox="0 0 44 50" aria-hidden className="absolute inset-0 overflow-visible">
        <defs>
          <linearGradient id={`sq-${icon}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5e3a21" />
            <stop offset="100%" stopColor="#2e1a0d" />
          </linearGradient>
        </defs>
        <path d={SHAPE} transform="translate(0 6)" fill="#140a03" />
        <g className="transition-transform duration-150 [transition-timing-function:cubic-bezier(.3,1.6,.5,1)] group-active:translate-y-[5px] group-active:duration-75 group-active:ease-out">
          <path d={SHAPE} fill={`url(#sq-${icon})`} stroke="#1c0f06" strokeWidth={2} />
          <path d="M8 3 H36" stroke="rgba(255,230,190,.25)" strokeWidth={1.5} strokeLinecap="round" />
          <path
            d={ICONS[icon]}
            fill="none"
            stroke="#f0dcb2"
            strokeWidth={icon === "back" ? 2.6 : icon === "pause" ? 3.4 : 2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </button>
  );
}
