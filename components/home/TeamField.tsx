"use client";

import { useId, useState } from "react";
import { notchPath } from "../frontier/NotchButton";

interface TeamFieldProps {
  label: string;
  value: string;
  placeholder: string;
  dotColor: string;
  onChange: (value: string) => void;
}

export const TEAM_NAME_MAX = 20;

const W = 310;
const H = 48;

/** A name blank pressed into the paper; it inks red and glows while you type. */
export function TeamField({ label, value, placeholder, dotColor, onChange }: TeamFieldProps) {
  const [focused, setFocused] = useState(false);
  const wellId = `well-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const stroke = focused ? "#8a2a1c" : "#3a2112";

  return (
    <label className="block">
      <span
        className="inked mb-1 ml-0.5 block font-sc text-[12px] font-extrabold tracking-[0.18em] transition-colors"
        style={{ color: focused ? "#8a2a1c" : undefined }}
      >
        {label}
      </span>
      <span
        className="relative block transition-[filter] duration-150"
        style={{
          width: W,
          height: H,
          filter: focused ? "drop-shadow(0 0 6px rgba(217,164,65,.55))" : undefined,
        }}
      >
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden className="absolute inset-0">
          <defs>
            {/* Darker along the top edge, so the field reads as pressed into the sheet. */}
            <linearGradient id={wellId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={focused ? "rgba(255,250,236,.75)" : "rgba(120,80,40,.22)"} />
              <stop offset="35%" stopColor={focused ? "rgba(255,250,236,.7)" : "rgba(255,244,220,.32)"} />
              <stop offset="100%" stopColor={focused ? "rgba(255,250,236,.65)" : "rgba(255,248,230,.5)"} />
            </linearGradient>
          </defs>
          <path d={notchPath(W, H, 9)} fill={`url(#${wellId})`} stroke={stroke} strokeWidth={focused ? 2.2 : 1.8} />
          <path d={notchPath(W, H, 9, 4)} fill="none" stroke={stroke} strokeWidth={0.9} opacity={0.75} />
          <path d={`M14 6.5 H${W - 14}`} stroke="rgba(58,33,18,.28)" strokeWidth={2} strokeLinecap="round" />
        </svg>
        <span className="relative flex h-full items-center gap-3 px-4">
          <span
            className="h-3 w-3 shrink-0 rounded-full transition-transform duration-150"
            style={{
              background: dotColor,
              boxShadow: "inset 0 0 0 2px rgba(0,0,0,.2), 0 1px 0 rgba(255,255,255,.5)",
              transform: focused ? "scale(1.25)" : undefined,
            }}
          />
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            maxLength={TEAM_NAME_MAX}
            placeholder={placeholder}
            aria-label={`${label} name`}
            className="min-w-0 flex-1 bg-transparent font-serif text-[20px] font-bold text-ink placeholder-ink/40 caret-outlaw outline-none"
            style={{ textOverflow: "ellipsis" }}
          />
          {focused && (
            <span className="shrink-0 font-sc text-[11px] font-extrabold tabular-nums text-ink-soft">
              {value.length}/{TEAM_NAME_MAX}
            </span>
          )}
        </span>
      </span>
    </label>
  );
}
