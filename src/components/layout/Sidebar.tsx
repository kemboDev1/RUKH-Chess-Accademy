import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Shield, Users, Trophy, Activity, Layout } from "lucide-react";
import { Link } from "react-router-dom";
import { useUIStore } from "@/store/ui";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { LanguageSwitcher, ThemeSwitcher } from "@/components/navigation/LanguageSwitcher";

const navItems = [
  { href: "/", labelKey: "common.home", icon: <Layout className="w-5 h-5" /> },
  { href: "/about", labelKey: "common.about", icon: <Shield className="w-5 h-5" /> },
  { href: "/courses", labelKey: "common.courses", icon: <Users className="w-5 h-5" /> },
  { href: "/coaches", labelKey: "common.coaches", icon: <Trophy className="w-5 h-5" /> },
  { href: "/chess-arena", labelKey: "common.chess", icon: <Activity className="w-5 h-5" /> },
];

function SidebarLinks() {
  const { t } = useTranslation();
  const location = useLocation();
  return (
    <nav className="flex-1 px-4 space-y-1" aria-label="Main navigation">
      {navItems.map((item) => {
        const isActive = location.pathname === item.href;
        return (
          <Link
            key={item.href}
            to={item.href}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left",
              isActive
                ? "bg-accent text-accent-soft shadow-sm"
                : "text-text-muted hover:bg-surface hover:text-text"
            )}
          >
            {item.icon}
            {t(item.labelKey)}
          </Link>
        );
      })}
    </nav>
  );
}

export function Sidebar() {
  const { sidebarOpen, setSidebarOpen } = useUIStore();

  return (
    <>
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: 0 }}
        exit={{ x: "-100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="fixed left-0 top-0 h-full z-50 w-72 bg-surface border-r border-border flex flex-col shadow-xl"
      >
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-accent-soft font-bold text-sm">
              R
            </div>
            <span className="text-xl font-bold heading tracking-tight">RUKH</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-text-muted hover:bg-surface"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <SidebarLinks />
        <div className="p-6 border-t border-border">
          <div className="space-y-3">
            <ThemeSwitcher />
            <LanguageSwitcher />
          </div>
        </div>
      </motion.div>
    </>
  );
}

export function DesktopSidebar() {
  return (
    <aside className="hidden md:flex flex-col w-72 bg-surface border-r border-border h-screen shrink-0 z-40">
      <div className="flex items-center justify-between p-6 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-accent-soft font-bold text-sm">
            R
          </div>
          <span className="text-xl font-bold heading tracking-tight">RUKH</span>
        </div>
      </div>
      <SidebarLinks />
      <div className="p-6 border-t border-border">
        <div className="space-y-3">
          <ThemeSwitcher />
          <LanguageSwitcher />
        </div>
      </div>
    </aside>
  );
}

export function MobileMenuTrigger() {
  const { setSidebarOpen } = useUIStore();
  return (
    <button
      onClick={() => setSidebarOpen(true)}
      className="rounded-lg p-2 text-text-muted hover:bg-surface transition-colors md:hidden"
      aria-label="Open menu"
    >
      <Menu className="w-5 h-5" />
    </button>
  );
}
