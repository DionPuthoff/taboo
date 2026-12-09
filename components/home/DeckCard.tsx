"use client";

import { motion } from "framer-motion";
import { CheckBadge } from "../frontier/Ink";
import { buzz } from "../../lib/haptics";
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
          ? "0 0 18px rgba(242,190,80,.6), 0 5px 0 #7a520f, 0 9px 10px rgba(40,20,8,.35), inset 0 1px 0 rgba(255,255,255,.55)"
          : "0 4px 0 #7a520f, 0 7px 8px rgba(40,20,8,.3), inset 0 1px 0 rgba(255,255,255,.45)",
      }
    : {
        background: "radial-gradient(ellipse at 50% 40%, #fdf6e3, #f3e2bd 70%, #e2c690)",
        border: selected ? "3px solid #a83526" : "2px solid #6b4423",
        boxShadow: selected
          ? "0 5px 0 #7a2418, 0 9px 10px rgba(40,20,8,.35), inset 0 1px 0 rgba(255,255,255,.8)"
          : "0 4px 0 #8a6436, 0 7px 8px rgba(40,20,8,.25), inset 0 1px 0 rgba(255,255,255,.8)",
      };

  return (
    <motion.button
      type="button"
      onClick={() => onToggle(deck.id)}
      onPointerDown={() => buzz(12)}
      aria-pressed={selected}
      animate={{ y: selected ? -2 : 0 }}
      whileTap={{ y: 4, scale: 0.975, boxShadow: "0 0 0 rgba(58,33,18,.6), 0 1px 2px rgba(40,20,8,.25)" }}
      transition={{ type: "spring", stiffness: 520, damping: 18 }}
      className={`relative min-h-[108px] touch-manipulation rounded-[9px] px-3.5 pb-3.5 pt-3 text-left transition-opacity ${
        selected ? "" : "opacity-[0.62]"
      } ${gold ? "text-[#2a170b]" : "text-ink"}`}
      style={surface}
    >
      {!gold && (
        <span className="pointer-events-none absolute inset-[5px] rounded-[5px] border border-ink-soft/45" aria-hidden />
      )}
      {selected && !gold && <CheckBadge />}
      <span className="flex items-center justify-between gap-1.5 whitespace-nowrap font-sc text-[13px] font-extrabold">
        <span
          className={`shrink-0 tracking-[-0.02em] ${deck.difficulty >= 4 ? "text-[12px]" : "text-[14px]"} ${gold ? "" : "text-brass"}`}
          aria-label={`Difficulty ${deck.difficulty}`}
        >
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
    </motion.button>
  );
}
