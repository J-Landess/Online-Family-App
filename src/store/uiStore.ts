import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UiState {
  bigButtonMode: boolean;
  setBigButtonMode: (value: boolean) => void;
  toggleBigButtonMode: () => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      bigButtonMode: false,
      setBigButtonMode: (value) => set({ bigButtonMode: value }),
      toggleBigButtonMode: () => set((s) => ({ bigButtonMode: !s.bigButtonMode })),
    }),
    { name: "family-dispatch-ui" },
  ),
);
