import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Crown, Lock, ShieldCheck, User } from "lucide-react";
import { useAuthStore } from "@/store/auth";
import { useT } from "@/lib/useT";
import { Snowfall } from "@/components/effects/Snowfall";

export function AdminLoginPage() {
  const { isAuthenticated, login } = useAuthStore();
  const { t } = useT();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [shake, setShake] = useState(0);

  if (isAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const ok = login(username.trim(), password.trim());
    if (ok) {
      navigate("/admin/dashboard");
    } else {
      setError(t.admin.invalidCreds);
      setShake((n) => n + 1);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-bg px-4 py-12 overflow-hidden">
      <Snowfall />
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-ice/15 blur-3xl" />

      <motion.div
        key={shake}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0, x: shake ? [0, -8, 8, -5, 5, 0] : 0 }}
        transition={{ duration: shake ? 0.35 : 0.5 }}
        className="relative z-10 w-full max-w-md"
      >
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-gold transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {t.common.backHome}
        </Link>

        <div className="rounded-[2rem] border border-border/80 bg-surface/90 p-8 shadow-2xl backdrop-blur-xl chess-glow">
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/40 bg-gold/15 text-gold">
              <Crown className="h-7 w-7" />
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              {t.admin.loginTag}
            </span>
            <h1 className="mt-1.5 font-serif text-3xl font-bold text-text">
              {t.admin.loginTitle}
            </h1>
            <p className="mt-2 text-xs text-text-muted">
              {t.admin.loginSubtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-text-muted">
                {t.admin.username}
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-subtle" />
                <input
                  required
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setError("");
                  }}
                  placeholder="salom"
                  autoComplete="username"
                  className="w-full rounded-xl border border-border bg-bg py-3 pl-10 pr-4 text-sm text-text outline-none focus:border-gold transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-text-muted">
                {t.admin.password}
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-subtle" />
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  placeholder="0000"
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-border bg-bg py-3 pl-10 pr-4 text-sm text-text outline-none focus:border-gold transition-colors"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-center text-xs font-semibold text-red-400">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#c49620] px-6 py-3.5 text-sm font-semibold text-[#0b101b] shadow-lg shadow-gold/25 hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer"
            >
              <ShieldCheck className="h-4 w-4" />
              {t.admin.signIn}
            </button>
          </form>

          <div className="mt-6 rounded-xl border border-ice/25 bg-ice/10 px-4 py-2.5 text-center font-mono text-[11px] text-ice">
            {t.admin.demoHint}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
