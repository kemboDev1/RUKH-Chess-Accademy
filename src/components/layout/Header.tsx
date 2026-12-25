import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Crown,
  Globe,
  Menu,
  Moon,
  ShieldCheck,
  Snowflake,
  Sun,
  X,
} from "lucide-react";
import { useUIStore } from "@/store/ui";
import { useT } from "@/lib/useT";
import type { Lang } from "@/types";
import { cn } from "@/lib/utils";

const LANG_OPTIONS: { code: Lang; label: string }[] = [
  { code: "uz", label: "UZ" },
  { code: "ru", label: "RU" },
  { code: "en", label: "EN" },
];

export function Header() {
  const { t, lang } = useT();
  const { theme, toggleTheme, snowEnabled, toggleSnow, setLang } = useUIStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setLangOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { to: "/", label: t.nav.home },
    { to: "/about", label: t.nav.about },
    { to: "/courses", label: t.nav.courses },
    { to: "/coaches", label: t.nav.coaches },
    { to: "/play", label: t.nav.play },
  ];

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border/70 bg-bg/85 backdrop-blur-xl shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-8">
        {/* Brand */}
        <Link to="/" className="group flex items-center gap-2.5 shrink-0">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-gold/40 bg-gradient-to-br from-gold/25 via-gold/10 to-transparent text-gold shadow-inner transition-transform duration-300 group-hover:scale-105">
            <Crown className="h-4.5 w-4.5" strokeWidth={1.8} />
          </div>
          <div className="leading-none">
            <span className="block font-serif text-lg font-bold tracking-wider text-text">
              {t.brand}
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-text-muted">
              {t.brandSub}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                cn(
                  "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "text-text"
                    : "text-text-muted hover:text-text"
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-border/80 bg-surface/90 shadow-sm"
                    />
                  )}
                  {item.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Snow Toggle */}
          <button
            type="button"
            onClick={toggleSnow}
            title={snowEnabled ? t.common.snowOn : t.common.snowOff}
            aria-label={snowEnabled ? t.common.snowOn : t.common.snowOff}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 cursor-pointer",
              snowEnabled
                ? "border-ice/45 bg-ice/15 text-ice"
                : "border-border/80 bg-surface/60 text-text-muted hover:text-text"
            )}
          >
            <Snowflake className={cn("h-4 w-4", snowEnabled && "animate-[spin_10s_linear_infinite]")} />
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border/80 bg-surface/60 text-text-muted transition-colors hover:border-gold/50 hover:text-text cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-gold" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          {/* Language Switcher */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              className="flex h-9 items-center gap-1.5 rounded-full border border-border/80 bg-surface/60 px-2.5 text-xs font-semibold uppercase tracking-wide text-text transition-colors hover:border-gold/50 cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-text-muted" />
              <span>{lang}</span>
            </button>
            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 mt-2 w-28 overflow-hidden rounded-xl border border-border bg-surface p-1 shadow-xl"
                >
                  {LANG_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => {
                        setLang(opt.code);
                        setLangOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer",
                        lang === opt.code
                          ? "bg-gold/15 text-gold"
                          : "text-text-muted hover:bg-surface-elevated hover:text-text"
                      )}
                    >
                      <span>{opt.label}</span>
                      {opt.code === "uz" && <span className="text-[10px] opacity-70">O'z</span>}
                      {opt.code === "ru" && <span className="text-[10px] opacity-70">Рус</span>}
                      {opt.code === "en" && <span className="text-[10px] opacity-70">Eng</span>}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Admin shortcut (desktop) */}
          <Link
            to="/admin/login"
            title={t.nav.admin}
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-border/80 bg-surface/60 text-text-muted transition-colors hover:border-gold/50 hover:text-gold sm:flex"
          >
            <ShieldCheck className="h-4 w-4" />
          </Link>

          {/* Register CTA (desktop) */}
          <Link
            to="/register"
            className="hidden items-center justify-center rounded-full bg-gradient-to-r from-[#d4af37] via-[#e2c25c] to-[#c49620] px-4 py-2 text-xs font-semibold tracking-wide text-[#0b101b] shadow-md shadow-gold/20 transition-all hover:brightness-110 active:scale-95 md:inline-flex"
          >
            {t.nav.register}
          </Link>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border/80 bg-surface/70 text-text lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-b border-border bg-bg/95 backdrop-blur-xl lg:hidden"
          >
            <div className="space-y-1 px-4 pb-5 pt-3">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    cn(
                      "block rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-gold/15 text-gold"
                        : "text-text-muted hover:bg-surface hover:text-text"
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="grid grid-cols-2 gap-2 pt-3">
                <Link
                  to="/register"
                  className="flex items-center justify-center rounded-xl bg-gradient-to-r from-[#d4af37] to-[#c49620] px-4 py-3 text-sm font-semibold text-[#0b101b]"
                >
                  {t.nav.register}
                </Link>
                <Link
                  to="/admin/login"
                  className="flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-3 text-sm font-medium text-text"
                >
                  <ShieldCheck className="h-4 w-4 text-gold" />
                  {t.nav.admin}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
