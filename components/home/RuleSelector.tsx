"use client";

import { buzz } from "../../lib/haptics";

import { TabooPenalty } from "../../lib/types";

interface RuleSelectorProps {
  tabooPenalty: TabooPenalty;
  onChangePenalty: (value: TabooPenalty) => void;
}

export function RuleSelector({ tabooPenalty, onChangePenalty }: RuleSelectorProps) {
  const option = (value: TabooPenalty, label: string, onColor: string) => {
    const on = tabooPenalty === value;
    return (
      <button
        type="button"
        onClick={() => onChangePenalty(value)}
        onPointerDown={() => buzz()}
        aria-pressed={on}
        className={`touch-manipulation px-2.5 py-2 font-sc text-[13px] font-extrabold transition duration-100 active:translate-y-px ${
          on ? "text-paper-light" : "text-ink active:bg-ink/10"
        }`}
        style={{
          background: on ? onColor : "linear-gradient(180deg, rgba(255,248,230,.55), rgba(226,198,144,.35))",
          boxShadow: on
            ? "inset 0 2px 4px rgba(0,0,0,.45), inset 0 -1px 0 rgba(255,255,255,.12)"
            : "inset 0 1px 0 rgba(255,255,255,.6), inset 0 -2px 0 rgba(58,33,18,.18)",
        }}
      >
        {label}
      </button>
    );
  };

  return (
    <div className="flex h-[54px] items-center justify-between">
      <span className="inked text-[18px] font-bold">Outlaw Penalty</span>
      <div className="flex overflow-hidden rounded-md border-[1.8px] border-ink shadow-[0_2px_0_rgba(58,33,18,.35)]">
        {option(0, "No Penalty", "#3a2112")}
        {option(-1, "−1 Point", "#8a2a1c")}
      </div>
    </div>
  );
}
