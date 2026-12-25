import { useUIStore } from "@/store/ui";
import { translations } from "@/lib/translations";

export function useT() {
  const lang = useUIStore((s) => s.lang);
  return { t: translations[lang], lang };
}
