import { useEffect, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { useUIStore } from "@/store/ui";

export function Providers({ children }: { children: ReactNode }) {
  const theme = useUIStore((s) => s.theme);
  const lang = useUIStore((s) => s.lang);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
