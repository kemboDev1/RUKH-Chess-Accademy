import { Link } from "react-router-dom";
import { MobileMenuTrigger } from "./Sidebar";
import { LanguageSwitcher, ThemeSwitcher } from "@/components/navigation/LanguageSwitcher";

export function Header() {
  return (
    <header className="sticky top-0 z-30 bg-surface/80 backdrop-blur border-b border-border">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <MobileMenuTrigger />
          <Link to="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center text-accent-soft font-bold text-xs">
              R
            </div>
            <span className="font-bold heading tracking-tight text-lg">RUKH</span>
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <ThemeSwitcher />
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
