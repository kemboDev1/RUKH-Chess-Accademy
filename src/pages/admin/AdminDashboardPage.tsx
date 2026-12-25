import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, ClipboardList, Trophy, Users } from "lucide-react";
import { useAdminDataStore } from "@/store/adminData";
import { useT } from "@/lib/useT";

const MONTHLY_BARS = [
  { month: "Jul", value: 42 },
  { month: "Aug", value: 58 },
  { month: "Sep", value: 84 },
  { month: "Oct", value: 76 },
  { month: "Nov", value: 92 },
  { month: "Dec", value: 100 },
];

export function AdminDashboardPage() {
  const { t } = useT();
  const { students, enrollments, courses, tournaments } = useAdminDataStore();

  const pendingCount = enrollments.filter((e) => e.status === "pending").length;
  const upcomingCount = tournaments.filter((tr) => tr.status === "upcoming").length;

  const stats = [
    { label: t.admin.totalStudents, value: students.length, icon: Users, color: "text-ice bg-ice/10 border-ice/30" },
    { label: t.admin.pendingApps, value: pendingCount, icon: ClipboardList, color: "text-gold bg-gold/10 border-gold/30" },
    { label: t.admin.activeCourses, value: courses.length, icon: BookOpen, color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/30" },
    { label: t.admin.upcomingEvents, value: upcomingCount, icon: Trophy, color: "text-violet-400 bg-violet-500/10 border-violet-500/30" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-bold text-text">{t.admin.dashboard}</h1>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, idx) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="rounded-2xl border border-border/80 bg-surface p-5"
            >
              <div className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border ${s.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="font-mono text-3xl font-bold text-text">{s.value}</div>
              <div className="mt-1 text-xs text-text-muted">{s.label}</div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Trend Chart */}
        <div className="rounded-3xl border border-border/80 bg-surface p-6 lg:col-span-7">
          <h2 className="font-serif text-xl font-semibold text-text mb-6">
            {t.admin.enrollmentTrend}
          </h2>
          <div className="flex h-52 items-end justify-between gap-3 pt-4">
            {MONTHLY_BARS.map((bar, i) => (
              <div key={bar.month} className="flex flex-1 flex-col items-center gap-2 h-full justify-end">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${bar.value}%` }}
                  transition={{ duration: 0.7, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full max-w-[44px] rounded-t-xl bg-gradient-to-t from-gold/40 via-gold to-[#f5d87e]"
                />
                <span className="font-mono text-[11px] text-text-subtle">{bar.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Applications */}
        <div className="rounded-3xl border border-border/80 bg-surface p-6 lg:col-span-5">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-serif text-xl font-semibold text-text">
              {t.admin.recentApps}
            </h2>
            <Link
              to="/admin/enrollments"
              className="inline-flex items-center gap-1 text-xs font-semibold text-gold hover:underline"
            >
              {t.common.viewAll}
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {enrollments.slice(0, 4).map((enr) => (
              <div
                key={enr.id}
                className="flex items-center justify-between rounded-xl border border-border/60 bg-bg/60 px-4 py-3"
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-text">{enr.fullName}</div>
                  <div className="truncate text-xs text-text-muted">{enr.courseName}</div>
                </div>
                <span
                  className={`ml-3 shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase ${
                    enr.status === "approved"
                      ? "bg-emerald-500/15 text-emerald-500"
                      : enr.status === "rejected"
                      ? "bg-red-500/15 text-red-400"
                      : "bg-gold/15 text-gold"
                  }`}
                >
                  {t.admin[enr.status]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
