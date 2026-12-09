"use client";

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
      disabled={disabled}
      aria-label={label}
      className="flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-ink-dark font-serif text-[19px] font-bold leading-none text-paper-cream transition active:scale-90 disabled:opacity-35"
      style={{
        background: "radial-gradient(circle at 40% 35%, #6b4226, #3a2112 70%)",
        boxShadow: "0 2px 2px rgba(40,20,8,.35), inset 0 0 0 2px rgba(240,220,178,.25)",
      }}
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
