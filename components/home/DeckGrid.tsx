"use client";

import { motion, AnimatePresence } from "framer-motion";
import { DECKS_BY_DIFFICULTY, GOLD_DECKS } from "../../lib/decks-meta";
import { InkRule } from "../frontier/Ink";
import { DeckCard } from "./DeckCard";

interface DeckGridProps {
  selectedDecks: string[];
  onToggle: (id: string) => void;
  goldUnlocked?: boolean;
}

export const DIFFICULTY_NAMES: Record<number, string> = {
  1: "Greenhorn",
  2: "Ranch Hand",
  3: "Deputy",
  4: "Sheriff",
  5: "Outlaw Legend",
};

export function DeckGrid({ selectedDecks, onToggle, goldUnlocked = false }: DeckGridProps) {
  return (
    <div className="space-y-4">
      {[1, 2, 3, 4, 5].map((difficulty) => (
        <div key={difficulty} className="space-y-2.5">
          <InkRule className="text-[12px] tracking-[0.2em]">
            Difficulty {difficulty} · {DIFFICULTY_NAMES[difficulty]}
          </InkRule>
          <div className="grid grid-cols-2 gap-3">
            {DECKS_BY_DIFFICULTY[difficulty].map((deck) => (
              <DeckCard
                key={deck.id}
                deck={deck}
                selected={selectedDecks.includes(deck.id)}
                onToggle={onToggle}
              />
            ))}
          </div>
        </div>
      ))}

      <AnimatePresence>
        {goldUnlocked && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="space-y-2.5 overflow-hidden pt-1"
          >
            <InkRule className="text-[12px] tracking-[0.2em] text-brass-deep">★ Secret · Gold Rush ★</InkRule>
            <div className="grid grid-cols-2 gap-3 pb-1">
              {GOLD_DECKS.map((deck) => (
                <DeckCard
                  key={deck.id}
                  deck={deck}
                  selected={selectedDecks.includes(deck.id)}
                  onToggle={onToggle}
                  gold
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
