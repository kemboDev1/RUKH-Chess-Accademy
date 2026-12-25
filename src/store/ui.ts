import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Lang, Theme } from "@/types";

interface UIState {
  theme: Theme;
  lang: Lang;
  sidebarOpen: boolean;
  setTheme: (theme: Theme) => void;
  setLang: (lang: Lang) => void;
  toggleTheme: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
}

const getInitialTheme = (): Theme => {
  if (typeof window === "undefined") return "light";
  const stored = (localStorage.getItem("rukhtheme") as Theme | null) ?? null;
  if (stored) return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      theme: getInitialTheme(),
      lang: "en",
      sidebarOpen: false,
      setTheme: (theme) => set({ theme }),
      setLang: (lang) => set({ lang }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
    }),
    {
      name: "rukhi-ui",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ theme: state.theme, lang: state.lang }),
    }
  )
);
