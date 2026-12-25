import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en";
import ru from "./locales/ru";
import uz from "./locales/uz";

const stored = (typeof localStorage !== "undefined"
  ? localStorage.getItem("rukhlang")
  : null) as "en" | "ru" | "uz" | null;

const lng: "en" | "ru" | "uz" = stored || "en";

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ru: { translation: ru },
    uz: { translation: uz },
  },
  lng,
  fallbackLng: "en",
  interpolation: { escapeValue: false },
  ns: ["translation"],
  defaultNS: "translation",
});

export default i18n;
