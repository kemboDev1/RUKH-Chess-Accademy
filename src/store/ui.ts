import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { BoardTheme, Lang, Theme } from "@/types";

interface UIState {
  theme: Theme;
  lang: Lang;
  snowEnabled: boolean;
  soundEnabled: boolean;
  boardTheme: BoardTheme;
  sidebarOpen: boolean;

  // Player ELO state
  playerElo: number;
  wins: number;
  draws: number;
  losses: number;
  eloHistory: number[];

  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  setLang: (lang: Lang) => void;
  toggleSnow: () => void;
  setSnowEnabled: (enabled: boolean) => void;
  toggleSound: () => void;
  setBoardTheme: (theme: BoardTheme) => void;
  setSidebarOpen: (open: boolean) => void;
  recordGameResult: (opponentElo: number, result: 1 | 0.5 | 0) => number;
  resetElo: () => void;
}

export function calculateEloDelta(
  playerElo: number,
  opponentElo: number,
  score: 1 | 0.5 | 0,
  kFactor = 32
): number {
  const expected = 1 / (1 + Math.pow(10, (opponentElo - playerElo) / 400));
  return Math.round(kFactor * (score - expected));
}

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      theme: "dark",
      lang: "uz",
      snowEnabled: true,
      soundEnabled: true,
      boardTheme: "winter",
      sidebarOpen: false,

      playerElo: 1200,
      wins: 0,
      draws: 0,
      losses: 0,
      eloHistory: [1200],

      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
      setLang: (lang) => set({ lang }),
      toggleSnow: () => set((state) => ({ snowEnabled: !state.snowEnabled })),
      setSnowEnabled: (snowEnabled) => set({ snowEnabled }),
      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
      setBoardTheme: (boardTheme) => set({ boardTheme }),
      setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),

      recordGameResult: (opponentElo, result) => {
        const current = get().playerElo;
        const delta = calculateEloDelta(current, opponentElo, result);
        const nextElo = Math.max(400, current + delta);
        set((s) => ({
          playerElo: nextElo,
          wins: s.wins + (result === 1 ? 1 : 0),
          draws: s.draws + (result === 0.5 ? 1 : 0),
          losses: s.losses + (result === 0 ? 1 : 0),
          eloHistory: [...s.eloHistory.slice(-11), nextElo],
        }));
        return delta;
      },
      resetElo: () =>
        set({ playerElo: 1200, wins: 0, draws: 0, losses: 0, eloHistory: [1200] }),
    }),
    {
      name: "rukhi-ui",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        theme: state.theme,
        lang: state.lang,
        snowEnabled: state.snowEnabled,
        soundEnabled: state.soundEnabled,
        boardTheme: state.boardTheme,
        playerElo: state.playerElo,
        wins: state.wins,
        draws: state.draws,
        losses: state.losses,
        eloHistory: state.eloHistory,
      }),
    }
  )
);
