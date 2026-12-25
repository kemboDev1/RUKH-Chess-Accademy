import { Outlet, Link, useLocation, Navigate } from "react-router-dom";
import { useAuthStore } from "@/store/auth";
import { useUIStore } from "@/store/ui";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, BookOpen, Users, Trophy, Star,
  FileText, Mail, Settings, ChevronLeft, Menu, LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ThemeSwitcher, LanguageSwitcher } from "@/components/navigation/LanguageSwitcher";

const adminNav = [
  { path: "/admin/dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
  { path: "/admin/courses", label: "Courses", icon: <BookOpen className="w-5 h-5" /> },
  { path: "/admin/coaches", label: "Coaches", icon: <Users className="w-5 h-5" /> },
  { path: "/admin/students", label: "Students", icon: <Users className="w-5 h-5" /> },
  { path: "/admin/tournaments", label: "Tournaments", icon: <Trophy className="w-5 h-5" /> },
  { path: "/admin/testimonials", label: "Testimonials", icon: <Star className="w-5 h-5" /> },
  { path: "/admin/enrollments", label: "Enrollments", icon: <FileText className="w-5 h-5" /> },
  { path: "/admin/messages", label: "Messages", icon: <Mail className="w-5 h-5" /> },
  { path: "/admin/settings", label: "Settings", icon: <Settings className="w-5 h-5" /> },
];

export function AdminLayout() {
  const { isAuthenticated } = useAuthStore();
  const { sidebarOpen, setSidebarOpen } = useUIStore();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="min-h-screen flex bg-bg">
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>
      <aside className="hidden md:flex flex-col w-64 bg-surface border-r border-border shrink-0">
        <div className="p-6 border-b border-border flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-accent-soft font-bold text-sm">
            R
          </div>
          <span className="font-bold heading text-lg">RUKH Admin</span>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {adminNav.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  active ? "bg-accent text-accent-soft" : "text-text-muted hover:bg-surface hover:text-text"
                }`}
              >
                {item.icon}
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-border space-y-2">
          <Link to="/" className="flex items-center gap-2 text-sm text-text-muted hover:text-text">
            <ChevronLeft className="w-4 h-4" /> Back to Website
          </Link>
          <div className="flex items-center gap-2">
            <ThemeSwitcher />
            <LanguageSwitcher />
          </div>
        </div>
      </aside>
      <div className="flex-1 flex flex-col">
        <header className="sticky top-0 z-30 bg-surface/80 backdrop-blur border-b border-border px-4 py-3 flex items-center justify-between">
          <button
            className="md:hidden rounded-lg p-2 text-text-muted hover:bg-surface"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="font-semibold text-text">Admin Panel</div>
          <Button variant="outline" size="sm" onClick={() => useAuthStore.getState().logout()}>
            <LogOut className="w-4 h-4 mr-2" /> Logout
          </Button>
        </header>
        <main className="flex-1 p-6 bg-bg overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
