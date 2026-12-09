"use client";

import { ButtonHTMLAttributes, ReactNode, Ref, useId } from "react";
import { buzz } from "../../lib/haptics";

/** Outline of a sign with scooped-out corners, optionally inset by `d`. */
export function notchPath(w: number, h: number, r = 10, d = 0): string {
  if (d === 0) {
    return `M${r} 0 H${w - r} A${r} ${r} 0 0 0 ${w} ${r} V${h - r} A${r} ${r} 0 0 0 ${w - r} ${h} H${r} A${r} ${r} 0 0 0 0 ${h - r} V${r} A${r} ${r} 0 0 0 ${r} 0 Z`;
  }
  const R = r + d;
  const e = Math.sqrt(R * R - d * d);
  return `M${e} ${d} H${w - e} A${R} ${R} 0 0 0 ${w - d} ${e} V${h - e} A${R} ${R} 0 0 0 ${w - e} ${h - d} H${e} A${R} ${R} 0 0 0 ${d} ${h - e} V${e} A${R} ${R} 0 0 0 ${e} ${d} Z`;
}

type Variant = "dark" | "line";

interface SignShapeProps {
  width: number;
  height: number;
  variant?: Variant;
  radius?: number;
  /** Fill for the "line" variant (defaults to a faint paper wash). */
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
}

/** The painted sign behind a button or tag. Purely decorative. */
export function SignShape({
  width,
  height,
  variant = "dark",
  radius = 10,
  fill = "rgba(255,244,220,.32)",
  stroke = "#3a2112",
  strokeWidth = 1.8,
}: SignShapeProps) {
  const id = useId().replace(/:/g, "");
  const outer = notchPath(width, height, radius);
  const inner = notchPath(width, height, radius, variant === "dark" ? 5 : 4);

  if (variant === "line") {
    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden className="absolute inset-0">
        <path d={outer} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
        <path d={inner} fill="none" stroke={stroke} strokeWidth={0.9} opacity={0.75} />
      </svg>
    );
  }

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden className="absolute inset-0">
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#55331d" />
          <stop offset="100%" stopColor="#2e1a0d" />
        </linearGradient>
        <filter id={`${id}n`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves={2} seed={4} />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 -.18" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>
      <path d={outer} fill={`url(#${id}g)`} stroke="#1c0f06" strokeWidth={2} />
      <path d={outer} fill="#000" filter={`url(#${id}n)`} />
      <path d={inner} fill="none" stroke="#e9d3a6" strokeWidth={1.1} opacity={0.7} />
    </svg>
  );
}

interface NotchButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  width: number;
  height: number;
  variant?: Variant;
  children: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

/** How far the sign stands off the paper, and how far it sinks when pressed. */
const LIFT = 6;

export function NotchButton({
  width,
  height,
  variant = "dark",
  children,
  className = "",
  style,
  onPointerDown,
  ref,
  ...props
}: NotchButtonProps) {
  const dark = variant === "dark";
  return (
    <button
      ref={ref}
      type="button"
      className={`group relative mx-auto block shrink-0 touch-manipulation outline-none focus-visible:drop-shadow-[0_0_6px_rgba(217,164,65,.9)] disabled:pointer-events-none disabled:opacity-45 ${
        dark ? "" : "inked"
      } ${className}`}
      style={{
        width,
        height: height + LIFT,
        filter: dark ? "drop-shadow(0 8px 7px rgba(40,20,8,.4))" : undefined,
        ...style,
      }}
      onPointerDown={(e) => {
        buzz(14);
        onPointerDown?.(e);
      }}
      {...props}
    >
      {/* The sign's edge, showing beneath the face. */}
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden className="absolute left-0" style={{ top: LIFT }}>
        <path d={notchPath(width, height, 10)} fill={dark ? "#140a03" : "rgba(58,33,18,.45)"} />
      </svg>
      <span
        className="absolute inset-x-0 top-0 block transition-[transform,filter] duration-75 ease-out group-hover:brightness-110 group-active:brightness-95"
        style={{ height }}
      >
        <span className="absolute inset-0 block transition-transform duration-150 [transition-timing-function:cubic-bezier(.3,1.6,.5,1)] group-active:translate-y-[5px] group-active:duration-75 group-active:ease-out">
          <SignShape width={width} height={height} variant={variant} />
          <span
            className={`relative flex h-full items-center justify-center gap-2 px-5 font-sc font-extrabold ${
              dark ? "text-paper-cream [text-shadow:0_1px_0_rgba(0,0,0,.45)]" : "text-ink"
            }`}
          >
            {children}
          </span>
        </span>
      </span>
    </button>
  );
}
