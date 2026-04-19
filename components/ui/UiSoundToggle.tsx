"use client";

import { useUiSound } from "@/lib/store/uiSound";
import { useMounted } from "@/hooks/useMounted";
import { playUiClick, resumeUiAudio } from "@/lib/sound/playUiClick";
import { Volume2, VolumeX } from "lucide-react";

/** Footer control — UI click sound is off by default. */
export function UiSoundToggle() {
  const mounted = useMounted();
  const enabled = useUiSound((s) => s.enabled);
  const toggle = useUiSound((s) => s.toggle);

  function handleClick() {
    const wasOff = !useUiSound.getState().enabled;
    toggle();
    if (wasOff && useUiSound.getState().enabled) {
      resumeUiAudio();
      queueMicrotask(() => playUiClick());
    }
  }

  if (!mounted) {
    return (
      <span className="inline-flex items-center gap-2 text-sand-200/50">
        <VolumeX size={12} aria-hidden />
        UI sound
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex items-center gap-2 text-sand-200 transition-colors hover:text-sand-50"
      aria-pressed={enabled}
      aria-label={enabled ? "Disable interface sounds" : "Enable subtle interface sounds"}
    >
      {enabled ? <Volume2 size={12} aria-hidden /> : <VolumeX size={12} aria-hidden />}
      <span>UI sound {enabled ? "on" : "off"}</span>
    </button>
  );
}
