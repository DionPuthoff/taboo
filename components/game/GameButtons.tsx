"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { CardOutcome } from "../../lib/types";

interface GameButtonsProps {
  skipsRemaining: number;
  onOutcome: (outcome: CardOutcome) => void;
  disabled?: boolean;
}

const RING = "inset 0 0 0 3px rgba(255,244,220,.55), inset 0 0 0 5px rgba(0,0,0,.18), 0 3px 3px rgba(40,20,8,.45)";

function Medallion({
  size,
  label,
  caption,
  captionColor,
  face,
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
  iconColor: string;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      <motion.button
        type="button"
        whileTap={{ scale: disabled ? 1 : 0.9 }}
        onClick={onClick}
        disabled={disabled}
        aria-label={label}
        className="flex items-center justify-center rounded-full border-2 border-ink-dark disabled:opacity-35"
        style={{ width: size, height: size, background: face, boxShadow: RING, color: iconColor }}
      >
        {children}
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
    <div className="flex items-start justify-center gap-[26px]">
      <div className="relative pt-1.5">
        <Medallion
          size={64}
          label="Skip"
          caption="Skip"
          captionColor="#8a5d0f"
          face="radial-gradient(circle at 40% 35%, #f6d77c, #d6a032 60%, #94641a)"
          iconColor="#3a2112"
          disabled={skipDisabled}
          onClick={() => onOutcome("skip")}
        >
          <svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 6 L11 12 L5 18" />
            <path d="M13 6 L19 12 L13 18" />
          </svg>
        </Medallion>
        <span
          className="absolute -right-1.5 top-0 flex h-[22px] w-[22px] items-center justify-center rounded-full border-[1.5px] border-ink-dark bg-outlaw font-serif text-[12px] font-bold text-[#f6e6c4]"
          aria-label={`${skipsRemaining} skips left`}
        >
          {skipsRemaining}
        </span>
      </div>

      <Medallion
        size={76}
        label="Outlawed word said"
        caption="Outlawed"
        captionColor="#8a2a1c"
        face="radial-gradient(circle at 40% 35%, #e0644b, #b0361f 60%, #741b10)"
        iconColor="#fff3df"
        disabled={disabled}
        onClick={() => onOutcome("taboo")}
      >
        <svg width={30} height={30} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" aria-hidden>
          <path d="M6 6 L18 18" />
          <path d="M18 6 L6 18" />
        </svg>
      </Medallion>

      <div className="pt-1.5">
        <Medallion
          size={64}
          label="Got it"
          caption="Got It"
          captionColor="#3f6e2f"
          face="radial-gradient(circle at 40% 35%, #92c96f, #4f8a35 60%, #2a5320)"
          iconColor="#fff3df"
          disabled={disabled}
          onClick={() => onOutcome("correct")}
        >
          <svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12.5 L10 17.5 L19 7" />
          </svg>
        </Medallion>
      </div>
    </div>
  );
}
