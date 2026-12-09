"use client";

import { Stage } from "../frontier/Stage";
import { NotchButton, SignShape } from "../frontier/NotchButton";
import { InkRule, StarDivider } from "../frontier/Ink";
import { CardOutcome, GameSettings, RoundRecord } from "../../lib/types";
import { TEAM_INK } from "./ReadyScreen";
import { TrailMap } from "./TrailMap";

interface RoundSummaryProps {
  record: RoundRecord;
  settings: GameSettings;
  teamScores: [number, number];
  onContinue: () => void;
  nextTeamName: string;
  isGameEnd: boolean;
}

const OUTCOME_LABEL: Record<CardOutcome, string> = {
  correct: "Got It",
  taboo: "Outlawed",
  skip: "Skipped",
};

const OUTCOME_COLOR: Record<CardOutcome, string> = {
  correct: "#3f6e2f",
  taboo: "#8a2a1c",
  skip: "#8a5d0f",
};

function ScoreBox({ name, score, color }: { name: string; score: number; color: string }) {
  return (
    <div className="inked relative h-24 w-[146px]">
      <SignShape width={146} height={96} variant="line" radius={9} />
      <div className="relative flex h-full flex-col items-center justify-center gap-1 px-3">
        <span className="truncate-line block max-w-full font-sc text-[16px] font-extrabold" style={{ color }}>
          {name}
        </span>
        <span className="font-rye text-[44px] leading-none" style={{ color }}>
          {score}
        </span>
      </div>
    </div>
  );
}

export function RoundSummary({ record, settings, teamScores, onContinue, nextTeamName, isGameEnd }: RoundSummaryProps) {
  const teamName = record.team === 0 ? settings.team1Name : settings.team2Name;
  const counts = {
    correct: record.entries.filter((e) => e.outcome === "correct").length,
    taboo: record.entries.filter((e) => e.outcome === "taboo").length,
    skip: record.entries.filter((e) => e.outcome === "skip").length,
  };
  const delta = record.scoreDelta;

  return (
    <Stage>
      <div className="absolute inset-x-0 bottom-[60px]">
        <TrailMap totalRounds={settings.totalRounds} round={record.round} roundDone={record.team === 1} />
      </div>

      <svg width={330} height={72} viewBox="0 0 330 72" aria-hidden className="inked absolute left-[30px] top-10">
        <path id="round-arc" d="M4 66 Q165 26 326 66" fill="none" />
        <text className="font-rye" fontSize={29} fill="#3a2112" textAnchor="middle">
          <textPath href="#round-arc" startOffset="50%">
            ROUND COMPLETE!
          </textPath>
        </text>
      </svg>
      <h1 className="sr-only">Round {record.round} complete</h1>

      <div className="absolute left-10 right-10 top-[116px] flex flex-col gap-2.5">
        <p className="inked m-0 flex items-baseline justify-center gap-2 font-sc text-[22px] font-extrabold">
          <span className="truncate-line max-w-[230px]" style={{ color: TEAM_INK[record.team] }}>
            {teamName}
          </span>
          <span className="shrink-0 font-rye text-[30px]" style={{ color: delta >= 0 ? "#4a6b2a" : "#8a2a1c" }}>
            {delta >= 0 ? "+" : ""}
            {delta}
          </span>
        </p>
        <StarDivider />

        <div className="inked grid grid-cols-3 border-y-[3px] border-double border-ink py-2 text-center">
          {(["correct", "taboo", "skip"] as const).map((key, i) => (
            <div key={key} className={i === 1 ? "border-x border-ink/60" : ""}>
              <p className="m-0 font-rye text-[34px] leading-[1.1]" style={{ color: OUTCOME_COLOR[key] }}>
                {counts[key]}
              </p>
              <p className="m-0 font-sc text-[12px] font-extrabold tracking-[0.14em]">{OUTCOME_LABEL[key]}</p>
            </div>
          ))}
        </div>

        {record.entries.length > 0 ? (
          <ul className="inked fade-y no-scrollbar max-h-[116px] overflow-y-auto py-1">
            {record.entries.map((entry, i) => (
              <li key={`${entry.card.id}-${i}`} className="flex items-baseline gap-2 py-1">
                <span className="truncate-line max-w-[190px] text-[20px] font-bold">{entry.card.word}</span>
                <span className="flex-1 -translate-y-[5px] border-b-2 border-dotted border-ink/50" />
                <span
                  className="shrink-0 font-sc text-[14px] font-extrabold uppercase tracking-[0.1em]"
                  style={{ color: OUTCOME_COLOR[entry.outcome] }}
                >
                  {OUTCOME_LABEL[entry.outcome]}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="inked py-3 text-center text-[17px] italic">No cards drawn this round.</p>
        )}

        <InkRule className="mt-1 text-[14px]">Scoreboard</InkRule>
        <div className="flex justify-center gap-3.5">
          <ScoreBox name={settings.team1Name} score={teamScores[0]} color={TEAM_INK[0]} />
          <ScoreBox name={settings.team2Name} score={teamScores[1]} color={TEAM_INK[1]} />
        </div>

        <NotchButton width={300} height={58} onClick={onContinue} className="mt-2">
          {isGameEnd ? (
            <span className="text-[19px] tracking-[0.08em]">SEE FINAL RESULTS</span>
          ) : (
            <span className="flex min-w-0 items-center gap-2 text-[19px] tracking-[0.08em]">
              <span className="shrink-0">PASS TO</span>
              <span className="truncate-line uppercase">{nextTeamName}</span>
              <span className="shrink-0">→</span>
            </span>
          )}
        </NotchButton>
      </div>
    </Stage>
  );
}
