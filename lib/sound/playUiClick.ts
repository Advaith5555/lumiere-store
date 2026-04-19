import { useUiSound } from "@/lib/store/uiSound";

let ctx: AudioContext | null = null;

function getContext(): AudioContext {
  if (!ctx) {
    ctx = new AudioContext();
  }
  return ctx;
}

/** Call after a user gesture so the first `playUiClick` is not blocked. */
export function resumeUiAudio() {
  if (typeof window === "undefined") return;
  try {
    const audio = getContext();
    if (audio.state === "suspended") {
      void audio.resume();
    }
  } catch {
    // ignore
  }
}

/**
 * One-shot, very quiet UI tick (synthesized — no audio file).
 * No-op when sound is off, reduced motion, or SSR.
 */
export function playUiClick() {
  if (typeof window === "undefined") return;
  if (!useUiSound.getState().enabled) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  try {
    const audio = getContext();
    if (audio.state === "suspended") {
      void audio.resume();
    }

    const t = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(2200, t);
    osc.frequency.exponentialRampToValueAtTime(380, t + 0.028);

    gain.gain.setValueAtTime(0.00001, t);
    gain.gain.exponentialRampToValueAtTime(0.045, t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.00001, t + 0.048);

    osc.connect(gain);
    gain.connect(audio.destination);

    osc.start(t);
    osc.stop(t + 0.055);
  } catch {
    // ignore (autoplay policies, etc.)
  }
}
