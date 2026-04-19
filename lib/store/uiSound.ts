"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type State = {
  enabled: boolean;
  setEnabled: (v: boolean) => void;
  toggle: () => void;
};

export const useUiSound = create<State>()(
  persist(
    (set, get) => ({
      enabled: false,
      setEnabled: (v) => set({ enabled: v }),
      toggle: () => set({ enabled: !get().enabled }),
    }),
    {
      name: "lumiere-ui-sound",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
