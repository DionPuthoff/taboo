"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { CardOutcome } from "../../lib/types";
import { buzz } from "../../lib/haptics";

interface GameButtonsProps {
  skipsRemaining: number;
  onOutcome: (outcome: CardOutcome) => void;
  disabled?: boolean;
}

/** Light rim, glossy top and a solid edge underneath: the medallion stands off the paper. */
function raised(edge: string) {
  return `inset 0 0 0 3px rgba(255,244,220,.55), inset 0 0 0 5px rgba(0,0,0,.18), inset 0 8px 12px rgba(255,255,255,.22), 0 7px 0 ${edge}, 0 12px 12px rgba(40,20,8,.42)`;
}
/** Same layers, pushed in: the edge disappears and the shading flips. */
function pressed(edge: string) {
  return `inset 0 0 0 3px rgba(255,244,220,.45), inset 0 0 0 5px rgba(0,0,0,.25), inset 0 -4px 10px rgba(255,255,255,.12), inset 0 4px 8px rgba(0,0,0,.28), 0 0 0 ${edge}, 0 1px 2px rgba(40,20,8,.35)`;
}

function Medallion({
  size,
  label,
  caption,
  captionColor,
  face,
  edge,
  iconColor,
  disabled,
  onClick,
  children,
}: {
  size: number;
  label: string;
  caption: string;
  captionColor: string;
  face: string;
  edge: string;
  iconColor: string;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-2.5">
      <motion.button
        type="button"
        onPointerDown={() => !disabled && buzz(20)}
        onClick={onClick}
        disabled={disabled}
        aria-label={label}
        initial={false}
        style={{ width: size, height: size, background: face, color: iconColor, boxShadow: raised(edge) }}
        whileHover={disabled ? undefined : { y: -1 }}
        whileTap={disabled ? undefined : { y: 7, scale: 0.95, boxShadow: pressed(edge) }}
        transition={{ type: "spring", stiffness: 520, damping: 17, mass: 1.1 }}
        className="flex touch-manipulation items-center justify-center rounded-full border-2 border-ink-dark disabled:opacity-35"
      >
        <span className="drop-shadow-[0_1px_0_rgba(0,0,0,.35)]">{children}</span>
      </motion.button>
      <span className="inked font-sc text-[13px] font-extrabold tracking-[0.12em]" style={{ color: captionColor }}>
        {caption}
      </span>
    </div>
  );
}

export function GameButtons({ skipsRemaining, onOutcome, disabled }: GameButtonsProps) {
  const skipDisabled = disabled || skipsRemaining <= 0;

  return (
    <div className="flex items-start justify-between px-[30px]">
      <div className="relative pt-2">
        <Medallion
          size={76}
          label="Skip"
          caption="Skip"
          captionColor="#8a5d0f"
          face="radial-gradient(circle at 40% 30%, #fbe39a, #d6a032 58%, #94641a)"
          edge="#6e4a10"
          iconColor="#3a2112"
          disabled={skipDisabled}
          onClick={() => onOutcome("skip")}
        >
          <svg width={32} height={32} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 6 L11 12 L5 18" />
            <path d="M13 6 L19 12 L13 18" />
          </svg>
        </Medallion>
        <motion.span
          key={skipsRemaining}
          initial={{ scale: 1.5 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 15 }}
          className="absolute -right-1 top-0 flex h-6 w-6 items-center justify-center rounded-full border-[1.5px] border-ink-dark bg-outlaw font-serif text-[12px] font-bold text-[#f6e6c4] shadow-[0_2px_0_#3e0f09]"
          aria-label={`${skipsRemaining} skips left`}
        >
          {skipsRemaining}
        </motion.span>
      </div>

      <Medallion
        size={90}
        label="Outlawed word said"
        caption="Outlawed"
        captionColor="#8a2a1c"
        face="radial-gradient(circle at 40% 30%, #ee7a60, #b0361f 58%, #741b10)"
        edge="#4a0f08"
        iconColor="#fff3df"
        disabled={disabled}
        onClick={() => onOutcome("taboo")}
      >
        <svg width={36} height={36} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" aria-hidden>
          <path d="M6 6 L18 18" />
          <path d="M18 6 L6 18" />
        </svg>
      </Medallion>

      <div className="pt-2">
        <Medallion
          size={76}
          label="Got it"
          caption="Got It"
          captionColor="#3f6e2f"
          face="radial-gradient(circle at 40% 30%, #a8d985, #4f8a35 58%, #2a5320)"
          edge="#1c3a14"
          iconColor="#fff3df"
          disabled={disabled}
          onClick={() => onOutcome("correct")}
        >
          <svg width={32} height={32} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12.5 L10 17.5 L19 7" />
          </svg>
        </Medallion>
      </div>
    </div>
  );
}
