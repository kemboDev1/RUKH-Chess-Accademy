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
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  setLang: (lang: Lang) => void;
  toggleSnow: () => void;
  setSnowEnabled: (enabled: boolean) => void;
  toggleSound: () => void;
  setBoardTheme: (theme: BoardTheme) => void;
  setSidebarOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      theme: "dark",
      lang: "uz",
      snowEnabled: true,
      soundEnabled: true,
      boardTheme: "winter",
      sidebarOpen: false,
      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
      setLang: (lang) => set({ lang }),
      toggleSnow: () => set((state) => ({ snowEnabled: !state.snowEnabled })),
      setSnowEnabled: (snowEnabled) => set({ snowEnabled }),
      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
      setBoardTheme: (boardTheme) => set({ boardTheme }),
      setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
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
      }),
    }
  )
);
