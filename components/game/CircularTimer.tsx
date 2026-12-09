"use client";

import { motion } from "framer-motion";

interface CircularTimerProps {
  secondsLeft: number;
  totalSeconds: number;
  size?: number;
}

const R = 38;
const CIRC = 2 * Math.PI * R;

/** Dark medallion with a brass ring that burns down; turns red for the last 10 seconds. */
export function CircularTimer({ secondsLeft, totalSeconds, size = 64 }: CircularTimerProps) {
  const progress = totalSeconds > 0 ? secondsLeft / totalSeconds : 0;
  const isUrgent = secondsLeft <= 10 && secondsLeft > 0;

  return (
    <div
      className="relative"
      style={{ width: size, height: size, filter: "drop-shadow(0 3px 3px rgba(40,20,8,.45))" }}
      role="timer"
      aria-label={`${secondsLeft} seconds left`}
    >
      {isUrgent && <div className="absolute inset-0 animate-pulse-ring rounded-full bg-outlaw-bright/50" />}
      <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden className="absolute inset-0">
        <defs>
          <radialGradient id="timer-face" cx="40%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#6b4226" />
            <stop offset="70%" stopColor="#3a2112" />
            <stop offset="100%" stopColor="#24140a" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="47" fill="url(#timer-face)" stroke="#1c0f06" strokeWidth={3} />
        <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(240,220,178,.2)" strokeWidth={7} />
        <motion.circle
          cx="50"
          cy="50"
          r={R}
          fill="none"
          stroke={isUrgent ? "#e0644b" : "#e8c886"}
          strokeWidth={7}
          strokeLinecap="round"
          strokeDasharray={CIRC}
          transform="rotate(-90 50 50)"
          animate={{ strokeDashoffset: CIRC * (1 - progress) }}
          transition={{ duration: 0.9, ease: "linear" }}
        />
      </svg>
      <span
        className={`absolute inset-0 flex items-center justify-center font-rye tabular-nums ${
          isUrgent ? "text-[#ffb4a6]" : "text-paper-cream"
        }`}
        style={{ fontSize: size * 0.37 }}
      >
        {secondsLeft}
      </span>
    </div>
  );
}
