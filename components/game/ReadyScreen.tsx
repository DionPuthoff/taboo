"use client";

import { motion } from "framer-motion";
import { Stage, InkArt } from "../frontier/Stage";
import { NotchButton } from "../frontier/NotchButton";
import { InkRule, Swash } from "../frontier/Ink";
import { TEAM_INK, TeamTintype } from "./TeamTintype";
import { GameSettings } from "../../lib/types";

interface ReadyScreenProps {
  settings: GameSettings;
  activeTeam: 0 | 1;
  currentRound: number;
  teamScores: [number, number];
  onReady: () => void;
}

export { TEAM_INK };

export function ReadyScreen({ settings, activeTeam, currentRound, teamScores, onReady }: ReadyScreenProps) {
  const teamName = activeTeam === 0 ? settings.team1Name : settings.team2Name;
  const score = teamScores[activeTeam];

  return (
    <Stage>
      <InkArt name="mesa" width={290} bottom={34} />
      <div className="absolute inset-x-0 top-[50px] flex flex-col items-center text-center">
        <InkRule className="text-[15px]">
          Round {currentRound} of {settings.totalRounds}
        </InkRule>

        <motion.div
          key={activeTeam}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 220, damping: 20 }}
          className="mt-3"
        >
          <TeamTintype team={activeTeam} width={306} />
        </motion.div>

        <h1
          className="inked mt-4 line-clamp-2 max-w-[310px] font-rye uppercase leading-[1.05]"
          style={{ color: TEAM_INK[activeTeam], overflowWrap: "anywhere", fontSize: teamName.length > 11 ? 34 : 42 }}
        >
          {teamName}
        </h1>
        <Swash className="mt-1.5" />
        <p className="inked mt-1.5 text-[19px] italic">
          Current bounty:{" "}
          <strong className="text-outlaw">
            {score} {Math.abs(score) === 1 ? "point" : "points"}
          </strong>
        </p>
        <p className="inked mx-11 mt-3 text-[17px] leading-[1.4]">
          Pass the phone to your Clue Giver. Get your posse to say the wanted word without saying it or any of
          the outlawed words below it.
        </p>
        <NotchButton width={300} height={64} onClick={onReady} className="mt-5">
          <span className="text-[25px] tracking-[0.1em]">READY… DRAW!</span>
        </NotchButton>
      </div>
    </Stage>
  );
}
