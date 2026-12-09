"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Card } from "../../lib/types";

interface GameCardProps {
  card: Card | null;
}

const CARD_W = 312;
const TEXT_W = 268;

/** Shrink the wanted word so its longest single word always fits on one line. */
function wordSize(word: string): number {
  const longest = Math.max(...word.split(/\s+/).map((w) => w.length), 1);
  return Math.max(26, Math.min(48, Math.floor(TEXT_W / (longest * 0.74))));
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

export function GameCard({ card }: GameCardProps) {
  return (
    <div className="relative" style={{ width: CARD_W }}>
      <AnimatePresence mode="wait">
        {card && (
          <motion.article
            key={card.id}
            initial={{ opacity: 0, y: 24, rotate: -3, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, rotate: -1, scale: 1 }}
            exit={{ opacity: 0, y: -24, rotate: 2, scale: 0.96 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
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
              <h2
                className="m-0 mb-4 mt-1 font-rye uppercase leading-[1.05] text-ink [text-wrap:balance]"
                style={{ fontSize: wordSize(card.word) }}
              >
                {card.word}
              </h2>
              <Ribbon />
              <ul className="mt-0.5 font-slab text-ink">
                {card.taboo.map((word, i) => (
                  <li
                    key={i}
                    className={`py-1.5 text-[22px] font-bold leading-tight ${
                      i < card.taboo.length - 1 ? "border-b-[1.2px] border-dotted border-ink/40" : ""
                    }`}
                  >
                    {word}
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  );
}
