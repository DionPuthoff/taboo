"use client";

import { CheckBadge } from "../frontier/Ink";
import { DeckMeta } from "../../lib/types";

interface DeckCardProps {
  deck: DeckMeta;
  selected: boolean;
  onToggle: (id: string) => void;
  gold?: boolean;
}

export function DeckCard({ deck, selected, onToggle, gold = false }: DeckCardProps) {
  const stars = "★".repeat(deck.difficulty);

  const surface = gold
    ? {
        background: "linear-gradient(140deg, #f8dc86, #dca541 55%, #b07a22)",
        border: selected ? "3px solid #fff3d6" : "2px solid #7a520f",
        boxShadow: selected
          ? "0 0 18px rgba(242,190,80,.6), 0 4px 8px rgba(40,20,8,.35)"
          : "0 3px 6px rgba(40,20,8,.3)",
      }
    : {
        background: "radial-gradient(ellipse at 50% 40%, #fdf6e3, #f3e2bd 70%, #e2c690)",
        border: selected ? "3px solid #a83526" : "2px solid #6b4423",
        boxShadow: selected ? "0 4px 8px rgba(40,20,8,.35)" : "0 3px 6px rgba(40,20,8,.25)",
      };

  return (
    <button
      type="button"
      onClick={() => onToggle(deck.id)}
      aria-pressed={selected}
      className={`relative min-h-[108px] rounded-[9px] px-3.5 pb-3.5 pt-3 text-left transition active:scale-[0.97] ${
        selected ? "" : "opacity-[0.62]"
      } ${gold ? "text-[#2a170b]" : "text-ink"}`}
      style={surface}
    >
      {!gold && (
        <span className="pointer-events-none absolute inset-[5px] rounded-[5px] border border-ink-soft/45" aria-hidden />
      )}
      {selected && !gold && <CheckBadge />}
      <span className="flex items-center justify-between font-sc text-[13px] font-extrabold">
        <span className={`text-[14px] tracking-[0.05em] ${gold ? "" : "text-brass"}`} aria-label={`Difficulty ${deck.difficulty}`}>
          {stars}
        </span>
        <span>{deck.cardCount} cards</span>
      </span>
      <span className="mt-2 block font-slab text-[19px] font-bold leading-[1.1]">{deck.shortName}</span>
      <span
        className={`mt-0.5 line-clamp-2 font-serif text-[13px] italic leading-[1.25] ${
          gold ? "text-[#4e3019]" : "text-ink-soft"
        }`}
      >
        {deck.description}
      </span>
    </button>
  );
}
