"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { NotchButton } from "../frontier/NotchButton";
import { InkStar, StarDivider } from "../frontier/Ink";

interface LeaveGameDialogProps {
  open: boolean;
  onKeepPlaying: () => void;
  onEndGame: () => void;
}

/** "End this game?" notice, pinned to the sheet while the clock is paused. */
export function LeaveGameDialog({ open, onKeepPlaying, onEndGame }: LeaveGameDialogProps) {
  const keepRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    keepRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onKeepPlaying();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onKeepPlaying]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="leave-game"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="absolute inset-0 z-50 flex items-center justify-center px-7"
          style={{ background: "rgba(26,15,8,.55)", backdropFilter: "blur(2px)" }}
          onClick={onKeepPlaying}
        >
          <motion.div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="leave-title"
            aria-describedby="leave-body"
            initial={{ scale: 0.88, y: 24, rotate: -2 }}
            animate={{ scale: 1, y: 0, rotate: -0.6 }}
            exit={{ scale: 0.92, y: 16, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full text-center"
          >
            {/* Torn cream notice, like the play cards. */}
            <svg width="100%" height="100%" aria-hidden className="absolute inset-0" style={{ filter: "drop-shadow(0 12px 16px rgba(0,0,0,.45))" }}>
              <defs>
                <filter id="notice-torn" x="-5%" y="-5%" width="110%" height="110%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves={3} seed={9} result="e" />
                  <feDisplacementMap in="SourceGraphic" in2="e" scale={8} xChannelSelector="R" yChannelSelector="G" />
                </filter>
                <radialGradient id="notice-cream" cx="50%" cy="40%" r="75%">
                  <stop offset="0%" stopColor="#fdf6e3" />
                  <stop offset="65%" stopColor="#f3e2bd" />
                  <stop offset="100%" stopColor="#d9b984" />
                </radialGradient>
              </defs>
              <rect x="2%" y="2.5%" width="96%" height="95%" rx="3" fill="url(#notice-cream)" filter="url(#notice-torn)" />
              <rect x="5%" y="7%" width="90%" height="86%" fill="none" stroke="#3a2112" strokeWidth={1.2} opacity={0.55} filter="url(#notice-torn)" />
            </svg>

            <div className="absolute -left-3 -top-5 rotate-[-12deg]">
              <InkStar size={54} label="!" fontSize={20} />
            </div>

            <div className="relative px-8 pb-7 pt-8">
              <p className="inked m-0 font-sc text-[12px] font-extrabold tracking-[0.24em] text-outlaw">Hold your horses</p>
              <h2 id="leave-title" className="inked m-0 mt-1 font-rye text-[34px] leading-[1.05]">
                END THIS GAME?
              </h2>
              <StarDivider className="mt-2" />
              <p id="leave-body" className="inked mx-auto mt-2 max-w-[250px] text-[17px] italic leading-snug">
                The scoreboard will be wiped and you&apos;ll ride back to the main screen.
              </p>

              <div className="mt-5 flex flex-col items-center gap-3">
                <NotchButton ref={keepRef} width={250} height={56} onClick={onKeepPlaying}>
                  <span className="text-[21px] tracking-[0.1em]">KEEP PLAYING</span>
                </NotchButton>
                <NotchButton width={200} height={46} variant="line" onClick={onEndGame}>
                  <span className="text-[17px] tracking-[0.12em] text-outlaw">END GAME</span>
                </NotchButton>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
