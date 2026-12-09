/** A tiny tap of vibration on phones that support it (most Android browsers). */
export function buzz(ms = 8): void {
  if (typeof navigator === "undefined" || typeof navigator.vibrate !== "function") return;
  try {
    navigator.vibrate(ms);
  } catch {
    // Some browsers block vibration without a user gesture; ignore.
  }
}
