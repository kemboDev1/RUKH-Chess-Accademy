import * as React from "react";
import { I18nextProvider } from "react-i18next";
import { ToastProvider } from "@/components/ui/Toast";
import i18n from "@/i18n";
import { useUIStore } from "@/store/ui";

export function Providers({ children }: { children: React.ReactNode }) {
  const { theme } = useUIStore();

  React.useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  return (
    <I18nextProvider i18n={i18n}>
      <ToastProvider>{children}</ToastProvider>
    </I18nextProvider>
  );
}
