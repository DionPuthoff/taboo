"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Stage, InkArt } from "../frontier/Stage";
import { NotchButton } from "../frontier/NotchButton";
import { InkRule, InkStar, Swash, initials } from "../frontier/Ink";
import { GameSettings } from "../../lib/types";

interface ReadyScreenProps {
  settings: GameSettings;
  activeTeam: 0 | 1;
  currentRound: number;
  teamScores: [number, number];
  onReady: () => void;
}

export const TEAM_INK = ["#7e2617", "#1f4f5a"] as const;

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

        <div className="relative mt-3 h-[210px] w-[272px]">
          <Image
            src="/art/tintype-sunset.webp"
            alt="A rider on a ridge at sunset"
            width={528}
            height={408}
            priority
            unoptimized
            decoding="sync"
            className="inked absolute inset-0 h-[210px] w-[272px]"
          />
          <svg width={272} height={210} viewBox="0 0 272 210" aria-hidden className="inked absolute inset-0">
            <ellipse cx="136" cy="105" rx="132" ry="101" fill="none" stroke="#3a2112" strokeWidth={2} />
            <ellipse cx="136" cy="105" rx="126" ry="95" fill="none" stroke="#3a2112" strokeWidth={0.8} />
          </svg>
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.15 }}
            className="absolute -bottom-10 left-1/2 -ml-[41px]"
          >
            <InkStar size={82} label={initials(teamName)} fontSize={30} />
          </motion.div>
        </div>

        <h1
          className="inked mt-[50px] line-clamp-2 max-w-[310px] font-rye uppercase leading-[1.05]"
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
