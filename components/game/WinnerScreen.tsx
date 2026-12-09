"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Stage, InkArt } from "../frontier/Stage";
import { NotchButton, SignShape } from "../frontier/NotchButton";
import { InkRule, InkStar, Swash } from "../frontier/Ink";
import { GameSettings, TeamStats } from "../../lib/types";
import { TEAM_INK, TeamTintype } from "./TeamTintype";

interface WinnerScreenProps {
  settings: GameSettings;
  teamStats: [TeamStats, TeamStats];
  onPlayAgain: () => void;
}

export function WinnerScreen({ teamStats, onPlayAgain }: WinnerScreenProps) {
  const router = useRouter();
  const [t1, t2] = teamStats;
  const isTie = t1.score === t2.score;
  const winnerIndex = t1.score > t2.score ? 0 : 1;
  const winner = teamStats[winnerIndex];

  return (
    <Stage>
      <FallingStars />
      <InkArt name="mesa" width={290} bottom={34} />

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 16 }}
        className="absolute inset-x-0 top-[46px] flex flex-col items-center text-center"
      >
        <InkRule className="text-[15px]">{isTie ? "It's a Standoff" : "The Winner"}</InkRule>
        <div className="mt-3.5">
          {isTie ? <InkStar size={96} label="★" fontSize={30} /> : <TeamTintype team={winnerIndex} width={170} />}
        </div>
        <h1
          className="inked mt-3.5 line-clamp-2 max-w-[310px] font-rye uppercase leading-[1.05]"
          style={{
            color: isTie ? "#3a2112" : TEAM_INK[winnerIndex],
            overflowWrap: "anywhere",
            fontSize: isTie || winner.name.length > 11 ? 34 : 42,
          }}
        >
          {isTie ? "Well Played, Partners" : winner.name}
        </h1>
        <p className="inked mt-1.5 text-[19px] italic">
          {isTie ? `Both posses finished on ${t1.score}` : `rides off with ${winner.score} ${Math.abs(winner.score) === 1 ? "point" : "points"}`}
        </p>
        <Swash className="mt-1" />
      </motion.div>

      <div className="absolute inset-x-0 top-[392px] flex flex-col items-center gap-2.5">
        {teamStats.map((team, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i === 0 ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="inked relative h-[72px] w-[310px]"
          >
            <SignShape width={310} height={72} variant="line" radius={9} />
            <div className="relative flex h-full items-center gap-3 px-5">
              <div className="min-w-0 flex-1 text-left">
                <p className="truncate-line m-0 font-sc text-[18px] font-extrabold" style={{ color: TEAM_INK[i] }}>
                  {team.name}
                </p>
                <p className="m-0 text-[13px] italic text-ink-soft">
                  {team.correct} got · {team.taboos} outlawed · {team.skips} skipped
                </p>
              </div>
              <span className="shrink-0 font-rye text-[34px] leading-none">{team.score}</span>
            </div>
          </motion.div>
        ))}

        <NotchButton width={300} height={60} onClick={onPlayAgain} className="mt-3">
          <span className="text-[22px] tracking-[0.1em]">RIDE AGAIN</span>
        </NotchButton>
        <NotchButton width={280} height={52} variant="line" onClick={() => router.push("/")}>
          <span className="text-[19px] tracking-[0.12em]">NEW SETUP</span>
        </NotchButton>
      </div>
    </Stage>
  );
}

interface FallingStar {
  left: number;
  delay: number;
  duration: number;
  size: number;
}

function makeStars(count: number): FallingStar[] {
  return Array.from({ length: count }, () => ({
    left: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 4 + Math.random() * 3,
    size: 10 + Math.random() * 10,
  }));
}

/** Brass stars drifting down the sheet. */
function FallingStars() {
  // Randomized once via lazy initializer so render itself stays pure/idempotent.
  const [stars] = useState(() => makeStars(14));
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {stars.map((s, i) => (
        <motion.span
          key={i}
          initial={{ y: -30, opacity: 0, rotate: 0 }}
          animate={{ y: 880, opacity: [0, 0.7, 0.7, 0], rotate: 180 }}
          transition={{ duration: s.duration, delay: s.delay, ease: "linear", repeat: Infinity, repeatDelay: 1 }}
          className="absolute top-0 text-brass"
          style={{ left: `${s.left}%`, fontSize: s.size }}
        >
          ★
        </motion.span>
      ))}
    </div>
  );
}
