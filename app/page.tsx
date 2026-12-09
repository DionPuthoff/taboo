"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Stage, InkArt, preloadArt } from "../components/frontier/Stage";
import { NotchButton } from "../components/frontier/NotchButton";
import { SquareButton } from "../components/frontier/SquareButton";
import { InkRule, StarDivider, Swash } from "../components/frontier/Ink";
import { TeamField } from "../components/home/TeamField";
import { NumberSelector } from "../components/home/NumberSelector";
import { RuleSelector } from "../components/home/RuleSelector";
import { DeckGrid } from "../components/home/DeckGrid";
import {
  DEFAULT_SETTINGS,
  loadGoldUnlocked,
  loadSettings,
  saveGoldUnlocked,
  saveSettings,
  stashPendingGame,
} from "../lib/storage";
import { GameSettings } from "../lib/types";
import { playSound, preloadSounds, setSoundEnabled } from "../lib/sound";

type View = "menu" | "howto" | "decks" | "setup";

const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.2 },
};

export default function HomePage() {
  const router = useRouter();
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS);
  const [goldUnlocked, setGoldUnlocked] = useState(false);
  const [showGoldToast, setShowGoldToast] = useState(false);
  const [view, setView] = useState<View>("menu");

  useEffect(() => {
    // Reading localStorage must happen after mount (server has no localStorage),
    // so this one-time sync from storage is an intentional exception to the
    // "no setState in effect" guideline rather than a derivable render value.
    const stored = loadSettings();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSettings(stored);
    setSoundEnabled(stored.soundEnabled);
    setGoldUnlocked(loadGoldUnlocked());
    preloadArt();
    preloadSounds();
  }, []);

  const update = <K extends keyof GameSettings>(key: K, value: GameSettings[K]) => {
    setSettings((prev) => {
      const next = { ...prev, [key]: value };
      saveSettings(next);
      return next;
    });
  };

  const toggleDeck = (id: string) => {
    setSettings((prev) => {
      const isSelected = prev.selectedDecks.includes(id);
      const nextDecks = isSelected
        ? prev.selectedDecks.filter((d) => d !== id)
        : [...prev.selectedDecks, id];
      const next = { ...prev, selectedDecks: nextDecks };
      saveSettings(next);
      return next;
    });
  };

  const handleSecretUnlock = () => {
    if (goldUnlocked) return;
    setGoldUnlocked(true);
    saveGoldUnlocked(true);
    setShowGoldToast(true);
    setTimeout(() => setShowGoldToast(false), 2400);
  };

  const hasDecks = settings.selectedDecks.length > 0;
  const hasNames = Boolean(settings.team1Name.trim() && settings.team2Name.trim());
  const canStart = hasDecks && hasNames;

  const handleStart = () => {
    if (!hasDecks) return setView("decks");
    if (!hasNames) return;
    playSound("start");
    stashPendingGame(settings);
    router.push("/game");
  };

  const toggleSound = () => {
    const on = !settings.soundEnabled;
    update("soundEnabled", on);
    setSoundEnabled(on);
    if (on) playSound("draw");
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {view === "menu" && (
        <motion.div key="menu" {...fade}>
          <MenuView
            soundOn={settings.soundEnabled}
            onToggleSound={toggleSound}
            onPlay={() => setView("decks")}
            onRules={() => setView("howto")}
          />
        </motion.div>
      )}
      {view === "howto" && (
        <motion.div key="howto" {...fade}>
          <HowToView onBack={() => setView("menu")} />
        </motion.div>
      )}
      {view === "setup" && (
        <motion.div key="setup" {...fade}>
          <SetupView
            settings={settings}
            update={update}
            canStart={canStart}
            onStart={handleStart}
            onBack={() => setView("decks")}
          />
        </motion.div>
      )}
      {view === "decks" && (
        <motion.div key="decks" {...fade}>
          <DecksView
            settings={settings}
            goldUnlocked={goldUnlocked}
            showGoldToast={showGoldToast}
            onToggle={toggleDeck}
            onSecret={handleSecretUnlock}
            onNext={() => setView("setup")}
            onBack={() => setView("menu")}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MenuView({
  soundOn,
  onToggleSound,
  onPlay,
  onRules,
}: {
  soundOn: boolean;
  onToggleSound: () => void;
  onPlay: () => void;
  onRules: () => void;
}) {
  return (
    <Stage paper="home">
      <SquareButton
        icon={soundOn ? "sound" : "mute"}
        label={soundOn ? "Turn sound off" : "Turn sound on"}
        onClick={onToggleSound}
        className="right-[34px] top-[44px]"
      />
      <div className="inked absolute inset-x-0 top-[178px] flex flex-col items-center">
        <h1 className="m-0 font-rye text-[54px] leading-none">OUTLAWED</h1>
        <svg width={286} height={30} viewBox="0 0 286 30" aria-hidden className="mt-0.5">
          <g fill="none" stroke="#3a2112" strokeWidth={2.2} strokeLinecap="round">
            <path d="M14 14 C80 24 160 4 236 10 C258 12 270 16 268 22 C266 28 256 27 256 21 C256 17 261 16 263 18" />
            <path d="M14 14 C9 13 6 10 9 8" />
          </g>
        </svg>
        <div className="mt-2.5 flex items-center gap-2.5">
          <span className="h-0.5 w-11 bg-ink" />
          <span className="font-sc text-[15px] font-extrabold tracking-[0.14em]">A Wild West Party Game</span>
          <span className="h-0.5 w-11 bg-ink" />
        </div>
        <StarDivider className="mt-3" />
      </div>

      <div className="absolute inset-x-0 top-[506px] flex flex-col items-center gap-5">
        <NotchButton width={300} height={70} onClick={onPlay}>
          <span className="text-[36px] tracking-[0.08em]">PLAY</span>
        </NotchButton>
        <NotchButton width={280} height={52} variant="line" onClick={onRules}>
          <span className="text-[20px] tracking-[0.12em]">HOUSE RULES</span>
        </NotchButton>
      </div>
    </Stage>
  );
}

function HowToView({ onBack }: { onBack: () => void }) {
  const scoring: [string, string, string][] = [
    ["#3f6e2f", "Got It", "+1 point"],
    ["#8a2a1c", "Outlawed", "−1 point (optional)"],
    ["#a8741f", "Skip", "no points; a few per turn"],
  ];
  return (
    <Stage>
      <InkArt name="mesa" width={290} bottom={34} />
      <SquareButton icon="back" label="Back" onClick={onBack} className="left-[34px] top-[44px]" />
      <div className="absolute left-[84px] right-[84px] top-[50px] text-center">
        <h1 className="inked m-0 font-rye text-[32px] leading-[1.05]">HOUSE RULES</h1>
        <Swash className="mt-1" />
      </div>

      <div className="inked absolute left-10 right-10 top-[140px] text-[17px] leading-snug">
        <InkRule className="text-[15px]">The Game</InkRule>
        <p className="m-0 mt-2">
          Two posses take turns. One player describes the <b>wanted word</b> on the card while their posse shouts
          guesses before the clock runs out.
        </p>

        <InkRule className="mt-5 text-[15px]">Outlawed Words</InkRule>
        <p className="m-0 mt-2">
          Under the wanted word are the <b>outlawed words</b>. Say one of them, or any part of the wanted word, and
          you&apos;re caught: tap Outlawed.
        </p>

        <InkRule className="mt-5 text-[15px]">Scoring</InkRule>
        <ul className="m-0 mt-2.5 list-none space-y-1.5 p-0">
          {scoring.map(([color, label, text]) => (
            <li key={label} className="flex items-baseline gap-2.5">
              <span className="h-3 w-3 shrink-0 translate-y-[1px] rounded-full" style={{ background: color }} />
              <span>
                <b className="font-sc font-extrabold" style={{ color }}>{label}</b> {text}
              </span>
            </li>
          ))}
        </ul>

        <InkRule className="mt-5 text-[15px]">Rounds</InkRule>
        <p className="m-0 mt-2">
          Each round, both posses get one turn. After the last round, the posse with the most points wins.
        </p>
      </div>
    </Stage>
  );
}

function SetupView({
  settings,
  update,
  canStart,
  onStart,
  onBack,
}: {
  settings: GameSettings;
  update: <K extends keyof GameSettings>(key: K, value: GameSettings[K]) => void;
  canStart: boolean;
  onStart: () => void;
  onBack: () => void;
}) {
  return (
    <Stage>
      <SquareButton icon="back" label="Back" onClick={onBack} className="left-[34px] top-[44px]" />
      <div className="absolute left-[84px] right-[84px] top-[50px] text-center">
        <h1 className="inked m-0 font-rye text-[28px] leading-[1.05]">TEAMS &amp; RULES</h1>
        <Swash className="mt-1" />
      </div>

      <div className="absolute left-10 right-10 top-[140px]">
        <InkRule className="text-[15px]">The Posses</InkRule>
        <div className="mt-2.5">
          <TeamField
            label="Team 1"
            value={settings.team1Name}
            placeholder="Cowboys"
            dotColor="#9c3324"
            onChange={(v) => update("team1Name", v)}
          />
        </div>
        <p className="inked mb-1 mt-2 text-center font-rye text-[16px]">VS</p>
        <TeamField
          label="Team 2"
          value={settings.team2Name}
          placeholder="Deputies"
          dotColor="#2f5f8a"
          onChange={(v) => update("team2Name", v)}
        />

        <InkRule className="mt-[22px] text-[15px]">The Rules</InkRule>
        <div className="mt-1">
          <NumberSelector
            label="Round Length"
            value={settings.roundSeconds}
            min={30}
            max={120}
            step={15}
            formatValue={(v) => `${v}s`}
            onChange={(v) => update("roundSeconds", v)}
          />
          <NumberSelector
            label="Number of Rounds"
            value={settings.totalRounds}
            min={1}
            max={10}
            onChange={(v) => update("totalRounds", v)}
          />
          <NumberSelector
            label="Free Skips"
            value={settings.freeSkips}
            min={0}
            max={10}
            onChange={(v) => update("freeSkips", v)}
          />
          <RuleSelector tabooPenalty={settings.tabooPenalty} onChangePenalty={(v) => update("tabooPenalty", v)} />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-[38px]">
        <NotchButton width={300} height={60} onClick={onStart} disabled={!canStart}>
          <span className={canStart ? "text-[24px] tracking-[0.1em]" : "text-[18px] tracking-[0.08em]"}>
            {canStart ? "SADDLE UP" : "NAME BOTH POSSES"}
          </span>
        </NotchButton>
      </div>
    </Stage>
  );
}

function DecksView({
  settings,
  goldUnlocked,
  showGoldToast,
  onToggle,
  onSecret,
  onNext,
  onBack,
}: {
  settings: GameSettings;
  goldUnlocked: boolean;
  showGoldToast: boolean;
  onToggle: (id: string) => void;
  onSecret: () => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const count = settings.selectedDecks.length;
  const canNext = count > 0;

  return (
    <Stage>
      <SquareButton icon="back" label="Back" onClick={onBack} className="left-[34px] top-[44px]" />
      <div className="absolute left-[84px] right-[84px] top-[50px] text-center">
        <h1 className="inked m-0 font-rye text-[28px] leading-[1.05]">PICK YOUR DECKS</h1>
      </div>
      <div className="absolute inset-x-0 top-[109px]">
        <Swash />
      </div>
      {/* Hidden: tap the end of the flourish to reveal the Gold Rush decks. */}
      <button
        type="button"
        onClick={onSecret}
        aria-label="???"
        tabIndex={-1}
        className="absolute right-[70px] top-[106px] h-7 w-7 rounded-full opacity-0"
      />
      <p className="inked absolute inset-x-0 top-[134px] m-0 text-center text-[21px] italic leading-tight">
        {count} {count === 1 ? "deck" : "decks"} selected · {count * 50} cards
      </p>

      <div className="fade-y no-scrollbar absolute bottom-[112px] left-[30px] right-[30px] top-[172px] touch-pan-y overflow-y-auto overflow-x-hidden overscroll-contain px-1.5 pb-4 pt-3.5">
        <DeckGrid selectedDecks={settings.selectedDecks} onToggle={onToggle} goldUnlocked={goldUnlocked} />
      </div>

      <div className="absolute inset-x-0 bottom-[38px]">
        <NotchButton width={300} height={60} onClick={onNext} disabled={!canNext}>
          <span className={canNext ? "text-[24px] tracking-[0.1em]" : "text-[18px] tracking-[0.08em]"}>
            {canNext ? "NEXT: TEAMS" : "PICK A DECK"}
          </span>
        </NotchButton>
      </div>

      <AnimatePresence>
        {showGoldToast && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="absolute inset-x-0 top-[150px] z-30 flex justify-center"
          >
            <p
              className="m-0 whitespace-nowrap rounded-full border-2 border-[#fff3d6] px-4 py-1.5 font-sc text-[14px] font-extrabold text-[#2a170b]"
              style={{
                background: "linear-gradient(140deg, #f8dc86, #dca541 55%, #b07a22)",
                boxShadow: "0 0 22px rgba(242,190,80,.6)",
              }}
            >
              ★ Gold Rush! Secret decks unlocked
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </Stage>
  );
}
