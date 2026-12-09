"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useGameEngine } from "../../hooks/useGameEngine";
import { readPendingGame, loadSettings, saveSettings } from "../../lib/storage";
import { CardOutcome, GameSettings } from "../../lib/types";
import { Stage, preloadArt } from "../../components/frontier/Stage";
import { SignShape } from "../../components/frontier/NotchButton";
import { SquareButton } from "../../components/frontier/SquareButton";
import { StarDivider } from "../../components/frontier/Ink";
import { CircularTimer } from "../../components/game/CircularTimer";
import { GameCard } from "../../components/game/GameCard";
import { GameButtons } from "../../components/game/GameButtons";
import { RoundSummary } from "../../components/game/RoundSummary";
import { WinnerScreen } from "../../components/game/WinnerScreen";
import { ReadyScreen } from "../../components/game/ReadyScreen";
import { TEAM_INK } from "../../components/game/TeamTintype";
import { PauseDialog } from "../../components/game/PauseDialog";
import { playSound, preloadSounds, setSoundEnabled, stopSound, SoundName } from "../../lib/sound";

const OUTCOME_SOUND: Record<CardOutcome, SoundName> = { correct: "correct", skip: "skip", taboo: "outlawed" };

export default function GamePage() {
  const router = useRouter();
  const [settings, setSettings] = useState<GameSettings | null>(null);

  useEffect(() => {
    const pending = readPendingGame() ?? loadSettings();
    if (!pending || pending.selectedDecks.length === 0) {
      router.replace("/");
      return;
    }
    // Reading session/localStorage must happen after mount, so this one-time
    // handoff from storage is an intentional exception to the "no setState in
    // effect" guideline rather than a value that could be derived during render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSettings(pending);
    preloadArt();
  }, [router]);

  if (!settings) return <Stage />;

  return <GameRunner settings={settings} />;
}

function GameRunner({ settings }: { settings: GameSettings }) {
  const router = useRouter();
  const engine = useGameEngine(settings);
  const { state, secondsLeft, currentCard, startTurn, pauseTurn, resumeTurn, handleOutcome, continueAfterRound, restart } =
    engine;
  const [lastOutcome, setLastOutcome] = useState<CardOutcome | null>(null);
  const [confirmLeave, setConfirmLeave] = useState(false);

  // Sound on/off is a device preference (home screen speaker, pause menu), not part of the game setup.
  const [soundOn, setSoundOn] = useState(true);
  const toggleSound = useCallback(() => {
    const on = !soundOn;
    setSoundOn(on);
    setSoundEnabled(on);
    saveSettings({ ...loadSettings(), soundEnabled: on });
  }, [soundOn]);

  useEffect(() => {
    const on = loadSettings().soundEnabled;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSoundOn(on);
    setSoundEnabled(on);
    preloadSounds();
    return () => stopSound("winner");
  }, []);

  // Time's up: the clock ran out (playing -> round or game end). Leaving mid-turn never gets here.
  const prevPhase = useRef(state.phase);
  useEffect(() => {
    const was = prevPhase.current;
    prevPhase.current = state.phase;
    if (was !== "playing") return;
    if (state.phase === "roundEnd") playSound("timeup");
    if (state.phase === "gameEnd") {
      playSound("timeup");
      playSound("winner", 1.6);
    }
  }, [state.phase]);

  const draw = useCallback(() => {
    playSound("draw");
    startTurn();
  }, [startTurn]);

  const play = useCallback(
    (outcome: CardOutcome) => {
      if (outcome === "skip" && state.skipsRemaining <= 0) return;
      playSound(OUTCOME_SOUND[outcome]);
      setLastOutcome(outcome);
      handleOutcome(outcome);
    },
    [handleOutcome, state.skipsRemaining],
  );

  const askToLeave = () => {
    pauseTurn();
    setConfirmLeave(true);
  };
  const keepPlaying = useCallback(() => {
    setConfirmLeave(false);
    resumeTurn();
  }, [resumeTurn]);
  const endGame = () => {
    setConfirmLeave(false);
    router.push("/");
  };

  const teamName = state.activeTeam === 0 ? state.settings.team1Name : state.settings.team2Name;
  const nextTeamName = state.activeTeam === 0 ? state.settings.team2Name : state.settings.team1Name;

  if (state.phase === "gameEnd") {
    return (
      <WinnerScreen
        settings={state.settings}
        teamStats={state.teamStats}
        onPlayAgain={() => {
          stopSound("winner");
          restart(state.settings);
        }}
      />
    );
  }

  if (state.phase === "roundEnd") {
    const lastRecord = state.history[state.history.length - 1];
    if (!lastRecord) return null;
    return (
      <RoundSummary
        record={lastRecord}
        settings={state.settings}
        teamScores={state.teamScores}
        onContinue={continueAfterRound}
        nextTeamName={nextTeamName}
        isGameEnd={false}
      />
    );
  }

  if (state.phase === "ready") {
    return (
      <ReadyScreen
        settings={state.settings}
        activeTeam={state.activeTeam}
        currentRound={state.currentRound}
        teamScores={state.teamScores}
        onReady={draw}
      />
    );
  }

  return (
    <Stage>

      <SquareButton icon="pause" label="Pause" onClick={askToLeave} className="left-[34px] top-[44px]" />
      <p className="inked absolute left-[90px] right-[104px] top-[58px] m-0 text-center font-sc text-[13px] font-extrabold tracking-[0.1em]">
        ROUND {state.currentRound} OF {state.settings.totalRounds}
      </p>
      <div className="absolute right-8 top-9">
        <CircularTimer secondsLeft={secondsLeft} totalSeconds={state.settings.roundSeconds} />
      </div>

      <div className="absolute inset-x-0 top-[112px] flex justify-center gap-3">
        <ScoreTag name={state.settings.team1Name} score={state.teamScores[0]} team={0} active={state.activeTeam === 0} />
        <ScoreTag name={state.settings.team2Name} score={state.teamScores[1]} team={1} active={state.activeTeam === 1} />
      </div>

      <div className="absolute inset-x-0 top-[172px] flex h-[388px] items-center justify-center">
        <GameCard card={currentCard} lastOutcome={lastOutcome} />
      </div>

      <div className="absolute inset-x-0 top-[600px]">
        <GameButtons skipsRemaining={state.skipsRemaining} onOutcome={play} disabled={!currentCard || confirmLeave} />
      </div>

      <div className="absolute inset-x-0 top-[728px] text-center">
        <StarDivider />
        <p className="inked m-0 mt-1.5 font-sc text-[11px] font-extrabold tracking-[0.2em]">NOW GUESSING</p>
        <p
          className="inked truncate-line mx-auto mt-0.5 max-w-[300px] font-sc text-[18px] font-extrabold tracking-[0.06em]"
          style={{ color: TEAM_INK[state.activeTeam] }}
        >
          {teamName}
        </p>
      </div>

      <PauseDialog
        open={confirmLeave}
        soundOn={soundOn}
        onToggleSound={toggleSound}
        onResume={keepPlaying}
        onEndGame={endGame}
      />
    </Stage>
  );
}

function ScoreTag({ name, score, team, active }: { name: string; score: number; team: 0 | 1; active: boolean }) {
  return (
    <div
      className={`relative h-9 w-[146px] ${active ? "" : "inked opacity-75"}`}
      style={active ? { filter: "drop-shadow(0 3px 2px rgba(40,20,8,.35))" } : undefined}
    >
      <SignShape width={146} height={36} variant={active ? "dark" : "line"} radius={active ? 10 : 9} />
      <div
        className="relative flex h-full items-center justify-center gap-2 px-3.5 font-sc text-[16px] font-extrabold tracking-[0.04em]"
        style={{ color: active ? "#f0dcb2" : TEAM_INK[team] }}
      >
        <span className="truncate-line">{name}</span>
        <span className="shrink-0 font-rye text-[18px] font-normal" style={{ color: active ? "#f0dcb2" : "#3a2112" }}>
          {score}
        </span>
      </div>
    </div>
  );
}
