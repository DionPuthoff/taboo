"use client";

import Image from "next/image";
import { ReactNode, useEffect, useRef, useState } from "react";

/** Every screen is laid out on a 390 × 844 sheet, then scaled to fit the device. */
export const STAGE_W = 390;
export const STAGE_H = 844;

const PAPERS = {
  home: "/art/paper-home.jpg",
  blank: "/art/paper-blank.jpg",
} as const;

interface StageProps {
  paper?: keyof typeof PAPERS;
  children: ReactNode;
}

export function Stage({ paper = "blank", children }: StageProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const fit = () => {
      const { width, height } = el.getBoundingClientRect();
      setScale(Math.min(width / STAGE_W, height / STAGE_H));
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
            width: STAGE_W * scale,
            height: STAGE_H * scale,
            transform: "translate(-50%, -50%)",
            visibility: scale ? "visible" : "hidden",
          }}
        >
          <div
            className="relative overflow-hidden rounded-[28px] text-ink"
            style={{
              background: "#e6cfa0",
              width: STAGE_W,
              height: STAGE_H,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
          >
            <Image
              src={PAPERS[paper]}
              alt=""
              width={1068}
              height={2172}
              priority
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
  rider: { src: "/art/ink-rider.png", w: 708, h: 492, alt: "A cowboy riding past the mesas" },
  mesa: { src: "/art/ink-mesa.png", w: 666, h: 216, alt: "" },
  cactus: { src: "/art/ink-cactus.png", w: 723, h: 342, alt: "" },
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
      className="inked pointer-events-none absolute select-none"
      style={{ left: (STAGE_W - width) / 2, bottom, width, height }}
    />
  );
}
