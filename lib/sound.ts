/**
 * Game sound effects, played through Web Audio so they start instantly and can overlap.
 *
 * Files are fetched and decoded once (preloadSounds) and then played from memory.
 * Browsers only let audio start after a tap, so the first sound always comes from a
 * button press; later sounds (time's up, the winner theme) ride on that unlocked context.
 */

export type SoundName = "start" | "draw" | "correct" | "skip" | "outlawed" | "timeup" | "winner";

const FILES: Record<SoundName, string> = {
  start: "/sounds/start-gallop.mp3",
  draw: "/sounds/draw-cock.mp3",
  correct: "/sounds/correct-gunshot.mp3",
  skip: "/sounds/skip-whip.mp3",
  outlawed: "/sounds/outlawed-ricochet.mp3",
  timeup: "/sounds/timeup-whistle.mp3",
  winner: "/sounds/winner-theme.mp3",
};

export const SOUND_FILES = Object.values(FILES);

/** Per-sound trim on top of the levelled files: the frequent ones sit a little lower. */
const GAIN: Record<SoundName, number> = {
  start: 1,
  draw: 1,
  correct: 0.8,
  skip: 0.9,
  outlawed: 0.9,
  timeup: 1,
  winner: 0.85,
};

type Playing = { src: AudioBufferSourceNode; gain: GainNode };

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let loading: Promise<void> | null = null;
let enabled = true;
const buffers = new Map<SoundName, AudioBuffer>();
const live = new Map<SoundName, Set<Playing>>();

function context(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (ctx) return ctx;
  const Ctor =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  try {
    // iOS 17+: "ambient" respects the silent switch and mixes with music already playing.
    const session = (navigator as unknown as { audioSession?: { type: string } }).audioSession;
    if (session) session.type = "ambient";
  } catch {
    // older browsers: no audio session control
  }
  ctx = new Ctor();
  master = ctx.createGain();
  master.connect(ctx.destination);
  return ctx;
}

/** Fetch and decode every sound once. Safe to call many times. */
export function preloadSounds(): Promise<void> {
  const c = context();
  if (!c) return Promise.resolve();
  if (!loading) {
    loading = Promise.all(
      (Object.keys(FILES) as SoundName[]).map(async (name) => {
        try {
          const res = await fetch(FILES[name]);
          const data = await res.arrayBuffer();
          const buffer = await new Promise<AudioBuffer>((resolve, reject) => c.decodeAudioData(data, resolve, reject));
          buffers.set(name, buffer);
        } catch {
          // A missing sound just stays silent.
        }
      }),
    ).then(() => undefined);
  }
  return loading;
}

export function setSoundEnabled(on: boolean): void {
  enabled = on;
  if (!on) stopAllSounds();
}

function start(name: string, buffer: AudioBuffer, at: number) {
  const c = ctx!;
  const src = c.createBufferSource();
  const gain = c.createGain();
  src.buffer = buffer;
  gain.gain.value = GAIN[name as SoundName];
  src.connect(gain).connect(master!);
  src.start(at);
  const entry = { src, gain };
  const set = live.get(name as SoundName) ?? new Set<Playing>();
  set.add(entry);
  live.set(name as SoundName, set);
  src.onended = () => set.delete(entry);
}

/** Play a sound now, or `delay` seconds from now. Call from a tap the first time. */
export function playSound(name: SoundName, delay = 0): void {
  if (!enabled) return;
  const c = context();
  if (!c) return;
  if (c.state !== "running") c.resume().catch(() => {});
  const buffer = buffers.get(name);
  if (buffer) {
    start(name, buffer, c.currentTime + delay);
    return;
  }
  // Not decoded yet (first moments after load): play it if it arrives quickly, else skip it.
  const asked = performance.now();
  preloadSounds().then(() => {
    const late = buffers.get(name);
    if (late && enabled && performance.now() - asked < 400) start(name, late, c.currentTime + delay);
  });
}

/** Fade out and stop every copy of one sound (e.g. the winner theme when leaving). */
export function stopSound(name: SoundName, fade = 0.4): void {
  const set = live.get(name);
  if (!ctx || !set) return;
  const now = ctx.currentTime;
  set.forEach(({ src, gain }) => {
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.linearRampToValueAtTime(0, now + fade);
    try {
      src.stop(now + fade + 0.02);
    } catch {
      // already stopped
    }
  });
  set.clear();
}

export function stopAllSounds(): void {
  (Object.keys(FILES) as SoundName[]).forEach((name) => stopSound(name, 0.15));
}
