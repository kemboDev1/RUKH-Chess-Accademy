import { useTranslation } from "react-i18next";
import { useUIStore } from "@/store/ui";
import { Dropdown } from "@/components/ui/Skeleton";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "ru", label: "Русский" },
  { code: "uz", label: "Oʻzbekcha" },
];

export function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const { lang, setLang } = useUIStore();
  return (
    <Dropdown
      triggerLabel={LANGUAGES.find((l) => l.code === lang)?.label || lang}
      items={LANGUAGES.map((l) => ({
        label: l.label,
        onClick: () => {
          i18n.changeLanguage(l.code as string);
          setLang(l.code as "en" | "ru" | "uz");
        },
      }))}
    />
  );
}

export function ThemeSwitcher() {
  const { theme, toggleTheme } = useUIStore();
  return (
    <button
      onClick={toggleTheme}
      className="rounded-lg p-2 text-text hover:bg-accent-soft transition-colors"
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {theme === "dark" ? (
        <span className="w-5 h-5 text-yellow-400">☀</span>
      ) : (
        <span className="w-5 h-5 text-slate-600">☾</span>
      )}
    </button>
  );
}
