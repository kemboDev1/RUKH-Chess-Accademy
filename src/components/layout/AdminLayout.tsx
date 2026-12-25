import { useState } from "react";
import { Link, Navigate, NavLink, Outlet, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  ClipboardList,
  Crown,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Moon,
  Settings,
  Sun,
  Trophy,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { useAuthStore } from "@/store/auth";
import { useUIStore } from "@/store/ui";
import { useAdminDataStore } from "@/store/adminData";
import { useT } from "@/lib/useT";

export function AdminLayout() {
  const { isAuthenticated, username, logout } = useAuthStore();
  const { theme, toggleTheme, lang, setLang } = useUIStore();
  const { enrollments, messages } = useAdminDataStore();
  const { t } = useT();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  const pendingCount = enrollments.filter((e) => e.status === "pending").length;
  const unreadCount = messages.filter((m) => !m.read).length;

  const navItems = [
    { to: "/admin/dashboard", label: t.admin.dashboard, icon: LayoutDashboard },
    { to: "/admin/enrollments", label: t.admin.enrollments, icon: ClipboardList, badge: pendingCount },
    { to: "/admin/courses", label: t.admin.courses, icon: BookOpen },
    { to: "/admin/coaches", label: t.admin.coaches, icon: UserCheck },
    { to: "/admin/students", label: t.admin.students, icon: Users },
    { to: "/admin/tournaments", label: t.admin.tournaments, icon: Trophy },
    { to: "/admin/messages", label: t.admin.messages, icon: Mail, badge: unreadCount },
    { to: "/admin/settings", label: t.admin.settings, icon: Settings },
  ];

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  const SidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-border/70 px-5 py-5">
        <Link to="/admin/dashboard" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-gold/40 bg-gold/15 text-gold">
            <Crown className="h-4.5 w-4.5" />
          </div>
          <div className="leading-none">
            <span className="block font-serif text-lg font-bold text-text">RUKH</span>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-gold">Admin</span>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          className="rounded-lg p-1.5 text-text-muted hover:text-text lg:hidden cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setDrawerOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-gold/15 text-gold border border-gold/30"
                    : "text-text-muted hover:bg-surface-elevated hover:text-text border border-transparent"
                }`
              }
            >
              <span className="flex items-center gap-2.5">
                <Icon className="h-4 w-4" />
                {item.label}
              </span>
              {item.badge ? (
                <span className="rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold text-[#0b101b]">
                  {item.badge}
                </span>
              ) : null}
            </NavLink>
          );
        })}
      </nav>

      <div className="space-y-2 border-t border-border/70 p-4">
        <Link
          to="/"
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-bg px-3 py-2 text-xs font-semibold text-text hover:border-gold transition-colors"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          {t.admin.viewSite}
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-400 hover:bg-red-500/20 transition-colors cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          {t.admin.logout}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-bg text-text">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-border/70 bg-surface lg:block sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: -264 }}
              animate={{ x: 0 }}
              exit={{ x: -264 }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 left-0 z-50 w-64 border-r border-border bg-surface lg:hidden"
            >
              {SidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border/70 bg-bg/85 px-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-text lg:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="text-sm font-medium text-text-muted">
              👋 <span className="font-semibold text-text">{username}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex rounded-full border border-border bg-surface p-0.5 text-[11px] font-semibold">
              {(["uz", "ru", "en"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`rounded-full px-2.5 py-1 uppercase transition-colors cursor-pointer ${
                    lang === code ? "bg-gold text-[#0b101b]" : "text-text-muted hover:text-text"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-text-muted hover:text-text cursor-pointer"
            >
              {theme === "dark" ? <Sun className="h-4 w-4 text-gold" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
