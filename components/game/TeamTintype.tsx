import Image from "next/image";

/** Ink colour for each team: red for team one (Cowboys), blue for team two (Deputies). */
export const TEAM_INK = ["#7e2617", "#23476b"] as const;

const TINTYPES = [
  { src: "/art/tintype-sunset.webp", alt: "A cowboy on horseback on a ridge at sundown" },
  { src: "/art/tintype-deputies.webp", alt: "A deputy standing outside the sheriff's office at sundown" },
] as const;

/**
 * Each team's oval photograph: team one gets the rider on the ridge, team two the
 * deputy outside the sheriff's office. A wash and frame in the team's colour mark which is which.
 */
export function TeamTintype({ team, width = 300 }: { team: 0 | 1; width?: number }) {
  const height = Math.round(width * (408 / 528));
  const art = TINTYPES[team];
  const color = TEAM_INK[team];
  return (
    <div className="relative" style={{ width, height }}>
      <Image
        src={art.src}
        alt={art.alt}
        width={528}
        height={408}
        priority
        unoptimized
        decoding="sync"
        className="inked absolute inset-0"
        style={{ width, height }}
      />
      {/* A faint wash of the team colour over the sepia. */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: color,
          mixBlendMode: "color",
          opacity: 0.22,
          WebkitMaskImage: "radial-gradient(ellipse at center, #000 52%, transparent 71%)",
          maskImage: "radial-gradient(ellipse at center, #000 52%, transparent 71%)",
        }}
      />
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden className="absolute inset-0">
        <ellipse
          cx={width / 2}
          cy={height / 2}
          rx={width / 2 - 3}
          ry={height / 2 - 3}
          fill="none"
          stroke={color}
          strokeWidth={2.6}
        />
        <ellipse
          cx={width / 2}
          cy={height / 2}
          rx={width / 2 - 9}
          ry={height / 2 - 9}
          fill="none"
          stroke="#3a2112"
          strokeWidth={0.9}
          opacity={0.8}
        />
      </svg>
    </div>
  );
}
