"use client";

import { buzz } from "../../lib/haptics";

interface NumberSelectorProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  formatValue?: (value: number) => string;
  onChange: (value: number) => void;
}

function Coin({ symbol, label, disabled, onClick }: { symbol: string; label: string; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      onPointerDown={() => buzz()}
      disabled={disabled}
      aria-label={label}
      className="flex h-8 w-8 touch-manipulation items-center justify-center rounded-full border-[1.5px] border-ink-dark font-serif text-[19px] font-bold leading-none text-paper-cream shadow-[0_3px_0_#1a0d05,0_5px_6px_rgba(40,20,8,.35),inset_0_0_0_2px_rgba(240,220,178,.25),inset_0_2px_0_rgba(255,230,190,.25)] transition duration-75 active:translate-y-[2px] active:shadow-[0_1px_0_#1a0d05,0_2px_3px_rgba(40,20,8,.3),inset_0_0_0_2px_rgba(240,220,178,.25),inset_0_2px_3px_rgba(0,0,0,.35)] disabled:opacity-35"
      style={{ background: "radial-gradient(circle at 40% 30%, #7a4c2c, #3a2112 70%)" }}
    >
      {symbol}
    </button>
  );
}

export function NumberSelector({ label, value, min, max, step = 1, formatValue, onChange }: NumberSelectorProps) {
  return (
    <div className="flex h-[46px] items-center justify-between border-b-[1.5px] border-dotted border-ink/50">
      <span className="inked text-[18px] font-bold">{label}</span>
      <div className="flex items-center gap-2.5">
        <Coin symbol="−" label={`Decrease ${label}`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - step))} />
        <span className="inked w-[46px] text-center font-rye text-[20px] tabular-nums">
          {formatValue ? formatValue(value) : value}
        </span>
        <Coin symbol="+" label={`Increase ${label}`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + step))} />
      </div>
    </div>
  );
}
