"use client";

import Image from "next/image";
import { ReactNode, useEffect, useRef } from "react";

/** Every screen is laid out on a 390 × 844 sheet, then scaled to fit the device. */
export const STAGE_W = 390;
export const STAGE_H = 844;

export const ART_URLS = [
  "/art/paper-home.webp",
  "/art/paper-blank.webp",
  "/art/ink-rider.webp",
  "/art/ink-mesa.webp",
  "/art/ink-cactus.webp",
  "/art/tintype-sunset.webp",
];

const PAPERS = {
  home: "/art/paper-home.webp",
  blank: "/art/paper-blank.webp",
} as const;

/**
 * Inline script for <head>: sets the sheet's scale before the first paint, so the
 * page shows at the right size without waiting for React. Stage refines it after.
 */
export const STAGE_SCALE_SCRIPT = `(function(){try{var s=Math.min(innerWidth/${STAGE_W},innerHeight/${STAGE_H});document.documentElement.style.setProperty('--stage-scale',String(s))}catch(e){}})();`;

interface StageProps {
  paper?: keyof typeof PAPERS;
  children?: ReactNode;
}

export function Stage({ paper = "blank", children }: StageProps) {
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const fit = () => {
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) return;
      document.documentElement.style.setProperty(
        "--stage-scale",
        String(Math.min(width / STAGE_W, height / STAGE_H)),
      );
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="fixed inset-0 bg-table">
      <div
        ref={frameRef}
        className="absolute"
        style={{
          top: "env(safe-area-inset-top)",
          bottom: "env(safe-area-inset-bottom)",
          left: "env(safe-area-inset-left)",
          right: "env(safe-area-inset-right)",
        }}
      >
        <div
          className="absolute left-1/2 top-1/2"
          style={{
            width: `calc(${STAGE_W}px * var(--stage-scale, 1))`,
            height: `calc(${STAGE_H}px * var(--stage-scale, 1))`,
            transform: "translate(-50%, -50%)",
          }}
        >
          <div
            className="relative overflow-hidden rounded-[28px] text-ink"
            style={{
              width: STAGE_W,
              height: STAGE_H,
              background: "#e6cfa0",
              transform: "scale(var(--stage-scale, 1))",
              transformOrigin: "top left",
            }}
          >
            <Image
              src={PAPERS[paper]}
              alt=""
              width={1068}
              height={2172}
              priority
              unoptimized
              decoding="sync"
              className="pointer-events-none absolute top-0 h-[844px] w-[415px] max-w-none select-none"
              style={{ left: -12.5 }}
            />
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

const ART = {
  rider: { src: "/art/ink-rider.webp", w: 708, h: 492, alt: "A cowboy riding past the mesas" },
  mesa: { src: "/art/ink-mesa.webp", w: 666, h: 216, alt: "" },
  cactus: { src: "/art/ink-cactus.webp", w: 723, h: 342, alt: "" },
} as const;

/** An engraved landscape strip printed along the bottom of the sheet. */
export function InkArt({ name, width = 290, bottom = 30 }: { name: keyof typeof ART; width?: number; bottom?: number }) {
  const art = ART[name];
  const height = Math.round((width * art.h) / art.w);
  return (
    <Image
      src={art.src}
      alt={art.alt}
      width={art.w}
      height={art.h}
      unoptimized
      priority
      decoding="sync"
      className="inked pointer-events-none absolute select-none"
      style={{ left: (STAGE_W - width) / 2, bottom, width, height }}
    />
  );
}

/** Warm the browser cache with every sheet and drawing so later screens appear instantly. */
export function preloadArt() {
  if (typeof window === "undefined") return;
  const run = () => {
    for (const url of ART_URLS) {
      const img = new window.Image();
      img.decoding = "async";
      img.src = url;
    }
  };
  if ("requestIdleCallback" in window) window.requestIdleCallback(run);
  else setTimeout(run, 300);
}
