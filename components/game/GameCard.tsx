"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Card, CardOutcome } from "../../lib/types";

interface GameCardProps {
  card: Card | null;
  /** How the previous card was played: it leaves in a matching direction. */
  lastOutcome?: CardOutcome | null;
}

/** Got It flies off right, Skip slides off left, Outlawed drops away. */
const cardVariants = {
  enter: { opacity: 0, y: 30, rotate: -3, scale: 0.94 },
  center: { opacity: 1, x: 0, y: 0, rotate: -1, scale: 1 },
  exit: (outcome: CardOutcome | null) =>
    outcome === "correct"
      ? { opacity: 0, x: 320, y: -30, rotate: 14, transition: { duration: 0.32, ease: "easeIn" as const } }
      : outcome === "skip"
        ? { opacity: 0, x: -320, rotate: -12, transition: { duration: 0.3, ease: "easeIn" as const } }
        : outcome === "taboo"
          ? { opacity: 0, y: 140, rotate: 6, scale: 0.9, transition: { duration: 0.32, ease: "easeIn" as const } }
          : { opacity: 0, y: -24, scale: 0.96, transition: { duration: 0.2 } },
};

const CARD_W = 312;
const TEXT_W = 268;

/** Height reserved for the wanted word, so the card never changes size. */
const WORD_BOX_H = 84;
const RYE_EM = 0.74; // average Rye capital width, in ems

/** Shortest possible "longest line" when the words are split across `n` lines. */
function bestLineLength(words: string[], n: number): number {
  if (n === 1 || words.length < n) return words.join(" ").length;
  let best = Infinity;
  for (let i = 1; i <= words.length - (n - 1); i++) {
    const first = words.slice(0, i).join(" ").length;
    if (first >= best) break;
    best = Math.min(best, Math.max(first, bestLineLength(words.slice(i), n - 1)));
  }
  return best;
}

/**
 * Fit the wanted word inside a fixed box, so the card never grows: one big
 * line when it fits, otherwise two or three balanced lines at the largest
 * size that still fits.
 */
function wordLayout(word: string): { size: number; lines: number } {
  const words = word.trim().split(/\s+/);
  let pick = { size: 0, lines: 1 };
  for (let n = 1; n <= Math.min(3, words.length); n++) {
    const byWidth = TEXT_W / (bestLineLength(words, n) * RYE_EM);
    const byHeight = WORD_BOX_H / (n * 1.04);
    const size = Math.floor(Math.min(48, byWidth, byHeight));
    // Only take an extra line if it buys a clearly bigger word.
    if (size > pick.size + 2) pick = { size, lines: n };
  }
  return { size: Math.max(16, pick.size), lines: pick.lines };
}

/**
 * The red OUTLAWED banner: it lies across the front of the card, folds back
 * around both edges, and its notched tails stick out from behind the paper.
 */
function Ribbon() {
  const w = CARD_W + 4;
  return (
    <div className="relative mx-[-24px] h-[44px]" style={{ width: w }}>
      {/* Tails sit behind the card paper (negative layer of the card). */}
      <svg
        width={w}
        height={44}
        viewBox={`0 0 ${w} 44`}
        aria-hidden
        className="absolute inset-0 overflow-visible"
        style={{ zIndex: -1 }}
      >
        <polygon points={`-42,10 12,10 12,44 -42,44 -29,27`} fill="#7a2418" />
        <polygon points={`${w + 42},10 ${w - 12},10 ${w - 12},44 ${w + 42},44 ${w + 29},27`} fill="#7a2418" />
        <path
          d={`M-38 14 H8 M-38 40 H8 M${w - 8} 14 H${w + 38} M${w - 8} 40 H${w + 38}`}
          stroke="#f3e2bd"
          strokeWidth={0.7}
          strokeDasharray="3 2"
          opacity={0.45}
        />
      </svg>
      {/* Band and the folds where it wraps round the edges. */}
      <svg
        width={w}
        height={44}
        viewBox={`0 0 ${w} 44`}
        aria-hidden
        className="absolute inset-0 overflow-visible"
        style={{ filter: "drop-shadow(0 2px 2px rgba(40,20,8,.4))" }}
      >
        <defs>
          <linearGradient id="ribbon-red" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#be4c3d" />
            <stop offset="100%" stopColor="#8a2a1c" />
          </linearGradient>
        </defs>
        <polygon points="0,34 12,34 12,44" fill="#3e0f09" />
        <polygon points={`${w},34 ${w - 12},34 ${w - 12},44`} fill="#3e0f09" />
        <rect x="0" y="0" width={w} height="34" fill="url(#ribbon-red)" />
        <path d={`M4 4 H${w - 4} M4 30 H${w - 4}`} stroke="#f3e2bd" strokeWidth={0.8} strokeDasharray="3 2" opacity={0.55} />
      </svg>
      <span className="relative flex h-[34px] items-center justify-center font-sc text-[18px] font-extrabold tracking-[0.2em] text-[#fbeccb]">
        ★ OUTLAWED ★
      </span>
    </div>
  );
}

export function GameCard({ card, lastOutcome = null }: GameCardProps) {
  return (
    <div className="relative" style={{ width: CARD_W }}>
      <AnimatePresence mode="popLayout" custom={lastOutcome} initial={false}>
        {card && (() => {
          const layout = wordLayout(card.word);
          return (
          <motion.article
            key={card.id}
            custom={lastOutcome}
            variants={cardVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="relative text-center"
            style={{ width: CARD_W }}
          >
            <svg
              width="100%"
              height="100%"
              aria-hidden
              className="absolute inset-0"
              style={{ filter: "drop-shadow(0 8px 10px rgba(40,20,8,.4))" }}
            >
              <defs>
                <filter id="card-torn" x="-5%" y="-5%" width="110%" height="110%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves={3} seed={5} result="e" />
                  <feDisplacementMap in="SourceGraphic" in2="e" scale={8} xChannelSelector="R" yChannelSelector="G" />
                </filter>
                <radialGradient id="card-cream" cx="50%" cy="42%" r="72%">
                  <stop offset="0%" stopColor="#fdf6e3" />
                  <stop offset="62%" stopColor="#f5e6c4" />
                  <stop offset="90%" stopColor="#e6cc98" />
                  <stop offset="100%" stopColor="#d3b27a" />
                </radialGradient>
              </defs>
              <rect x="1.9%" y="1.6%" width="96.2%" height="96.8%" rx="3" fill="url(#card-cream)" filter="url(#card-torn)" />
            </svg>

            <div className="relative px-[22px] pb-6 pt-[26px]">
              <div className="mb-3.5 mt-1 flex items-center justify-center" style={{ height: WORD_BOX_H }}>
                <h2
                  className="m-0 font-rye uppercase leading-[1.02] text-ink [text-wrap:balance]"
                  style={{
                    fontSize: layout.size,
                    whiteSpace: layout.lines === 1 ? "nowrap" : "normal",
                  }}
                >
                  {card.word}
                </h2>
              </div>
              <Ribbon />
              <ul className="mt-0.5 font-slab text-ink">
                {card.taboo.map((word, i) => (
                  <li
                    key={i}
                    className={`truncate-line py-1.5 font-bold leading-tight ${
                      i < card.taboo.length - 1 ? "border-b-[1.2px] border-dotted border-ink/40" : ""
                    }`}
                    style={{ fontSize: word.length > 16 ? 18 : 22 }}
                  >
                    {word}
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}
