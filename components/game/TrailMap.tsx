import { InkRule } from "../frontier/Ink";

interface TrailMapProps {
  totalRounds: number;
  /** Round that just finished a turn (1-based). */
  round: number;
  /** True once both teams have played this round. */
  roundDone: boolean;
}

const W = 318;
const H = 100;
const PAD = 20;
const MID = 44;
const WAVE = 11;

/** Height of the winding trail at a given x. */
function trailY(x: number): number {
  return MID + WAVE * Math.sin(((x - PAD) / (W - 2 * PAD)) * Math.PI * 2);
}

const STAR = "0,-11 3.2,-4.4 10.5,-3.4 5.1,1.7 6.5,8.9 0,5.4 -6.5,8.9 -5.1,1.7 -10.5,-3.4 -3.2,-4.4";

/**
 * Ink trail across the bottom of Round Complete: one waypoint per round, stars for
 * rounds both posses have ridden, a half-inked stop for the round in progress.
 * Drawn inline, so it appears with the rest of the page.
 */
export function TrailMap({ totalRounds, round, roundDone }: TrailMapProps) {
  const n = Math.max(1, totalRounds);
  const span = W - 2 * PAD;
  const xs = Array.from({ length: n }, (_, i) => (n === 1 ? W / 2 : PAD + (span * i) / (n - 1)));

  const path = Array.from({ length: 61 }, (_, i) => {
    const x = PAD + (span * i) / 60;
    return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${trailY(x).toFixed(1)}`;
  }).join(" ");

  return (
    <div className="inked flex flex-col items-center">
      <InkRule className="text-[14px] tracking-[0.2em]">
        Round {round} of {n}
      </InkRule>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Round ${round} of ${n}`} className="mt-1.5">
        <path d={path} fill="none" stroke="#3a2112" strokeWidth={2.4} strokeDasharray="6 6" strokeLinecap="round" opacity={0.75} />
        {xs.map((x, i) => {
          const r = i + 1;
          const y = trailY(x);
          const done = r < round || (r === round && roundDone);
          const half = r === round && !roundDone;
          const last = r === n;
          return (
            <g key={r} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
              {done ? (
                <>
                  <circle r={14} fill="#f3e2bd" stroke="#3a2112" strokeWidth={1.8} />
                  <polygon points={STAR} fill="#3a2112" />
                </>
              ) : half ? (
                <>
                  <circle r={14} fill="#f3e2bd" stroke="#8a2a1c" strokeWidth={2.2} />
                  <path d="M0 -14 A14 14 0 0 0 0 14 Z" fill="#8a2a1c" />
                </>
              ) : (
                <circle r={11} fill="rgba(243,226,189,.6)" stroke="#3a2112" strokeWidth={1.6} strokeDasharray="3 3" />
              )}
              {last && (
                <g transform="translate(0 -15)">
                  <line x1={0} y1={0} x2={0} y2={-20} stroke="#3a2112" strokeWidth={1.8} />
                  <path d="M0 -20 L15 -15 L0 -10 Z" fill="#8a2a1c" />
                </g>
              )}
              <text
                y={30}
                textAnchor="middle"
                className="font-sc"
                fontSize={12}
                fontWeight={800}
                fill={r === round ? "#8a2a1c" : "#3a2112"}
              >
                {r}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
