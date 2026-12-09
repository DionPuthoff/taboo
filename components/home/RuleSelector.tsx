"use client";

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
        aria-pressed={on}
        className={`px-2.5 py-2 font-sc text-[13px] font-extrabold transition ${on ? "text-paper-light" : "text-ink"}`}
        style={{ background: on ? onColor : "transparent" }}
      >
        {label}
      </button>
    );
  };

  return (
    <div className="flex h-[54px] items-center justify-between">
      <span className="inked text-[18px] font-bold">Outlaw Penalty</span>
      <div className="flex overflow-hidden rounded-md border-[1.8px] border-ink">
        {option(0, "No Penalty", "#3a2112")}
        {option(-1, "−1 Point", "#8a2a1c")}
      </div>
    </div>
  );
}
