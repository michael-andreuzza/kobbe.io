import { defineSound } from "@web-kits/audio";
import type { SoundDefinition } from "@web-kits/audio";

/**
 * Synthesized UI sounds for the marketing site (no audio assets). Definitions
 * come from the @web-kits/audio patches by Raphael Salaja ("core" for tick,
 * "minimal" for the toggles, the same switch sound as lexingtonthemes.com).
 * Sounds only ever play in direct response to a pointer or keyboard
 * interaction.
 */

export type UiSoundName = "tick" | "toggle-on" | "toggle-off";

const definitions: Record<UiSoundName, SoundDefinition> = {
  tick: {
    source: { type: "sine", frequency: 1500, fm: { ratio: 0.5, depth: 60 } },
    envelope: { attack: 0, decay: 0.01, sustain: 0, release: 0.004 },
    gain: 0.15,
  },
  "toggle-on": {
    source: { type: "sine", frequency: 1100 },
    envelope: { attack: 0, decay: 0.02, sustain: 0, release: 0.006 },
    gain: 0.08,
  },
  "toggle-off": {
    source: { type: "sine", frequency: 900 },
    envelope: { attack: 0, decay: 0.018, sustain: 0, release: 0.005 },
    gain: 0.06,
  },
};

const players = new Map<UiSoundName, () => unknown>();

export function playUiSound(name: UiSoundName): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    let play = players.get(name);
    if (!play) {
      play = defineSound(definitions[name]);
      players.set(name, play);
    }
    play();
  } catch {
    // Web Audio unavailable or blocked; sounds are never load-bearing.
  }
}
