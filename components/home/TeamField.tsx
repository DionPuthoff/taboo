"use client";

import { SignShape } from "../frontier/NotchButton";

interface TeamFieldProps {
  label: string;
  value: string;
  placeholder: string;
  dotColor: string;
  onChange: (value: string) => void;
}

export const TEAM_NAME_MAX = 20;

export function TeamField({ label, value, placeholder, dotColor, onChange }: TeamFieldProps) {
  return (
    <label className="block">
      <span className="inked mb-1 ml-0.5 block font-sc text-[12px] font-extrabold tracking-[0.18em]">{label}</span>
      <span className="relative block h-12 w-[310px]">
        <SignShape width={310} height={48} variant="line" radius={9} />
        <span className="relative flex h-full items-center gap-3 px-4">
          <span
            className="h-3 w-3 shrink-0 rounded-full"
            style={{ background: dotColor, boxShadow: "inset 0 0 0 2px rgba(0,0,0,.2)" }}
          />
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            maxLength={TEAM_NAME_MAX}
            placeholder={placeholder}
            aria-label={`${label} name`}
            className="min-w-0 flex-1 bg-transparent font-serif text-[20px] font-bold text-ink placeholder-ink/40 outline-none"
            style={{ textOverflow: "ellipsis" }}
          />
        </span>
      </span>
    </label>
  );
}
