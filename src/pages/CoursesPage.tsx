import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, BookOpen, Calendar, Check, Clock, User, X } from "lucide-react";
import { useT } from "@/lib/useT";
import { useAdminDataStore } from "@/store/adminData";
import { formatMoney } from "@/lib/translations";
import type { CourseItem, CourseLevel } from "@/types";

const FILTER_KEYS: Array<"all" | CourseLevel> = [
  "all",
  "beginner",
  "intermediate",
  "advanced",
  "kids",
  "private",
];

export function CoursesPage() {
  const { t, lang } = useT();
  const courses = useAdminDataStore((s) => s.courses);
  const [filter, setFilter] = useState<"all" | CourseLevel>("all");
  const [selected, setSelected] = useState<CourseItem | null>(null);

  const visible = filter === "all" ? courses : courses.filter((c) => c.level === filter);

  return (
    <div className="pt-28 pb-24 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl space-y-4"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
            {t.courses.tag}
          </span>
          <h1 className="font-serif text-4xl font-bold text-text sm:text-6xl">
            {t.courses.title}
          </h1>
          <p className="text-base text-text-muted sm:text-lg">
            {t.courses.subtitle}
          </p>
        </motion.div>

        {/* Filter Pills */}
        <div className="mt-10 flex flex-wrap gap-2">
          {FILTER_KEYS.map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-gradient-to-r from-[#d4af37] to-[#c49620] text-[#0b101b] shadow-md"
                    : "border border-border bg-surface text-text-muted hover:border-gold/50 hover:text-text"
                }`}
              >
                {t.courses.filters[key]}
              </button>
            );
          })}
        </div>

        {/* Courses Grid */}
        {visible.length === 0 ? (
          <div className="mt-14 rounded-3xl border border-border bg-surface p-12 text-center text-text-muted">
            {t.courses.empty}
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((course, idx) => (
              <motion.div
                key={course.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="group relative flex flex-col rounded-3xl border border-border/80 bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-2xl"
              >
                {course.popular && (
                  <span className="absolute right-5 top-5 rounded-full border border-gold/40 bg-gold/15 px-3 py-1 text-[11px] font-semibold text-gold">
                    {t.common.popular}
                  </span>
                )}
                <span className="mb-4 inline-flex w-fit rounded-full bg-ice/10 px-3 py-1 text-xs font-semibold text-ice">
                  {t.courses.filters[course.level]}
                </span>
                <h3 className="font-serif text-2xl font-bold text-text">
                  {course.title[lang]}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-text-muted flex-1">
                  {course.description[lang]}
                </p>

                <div className="mt-5 space-y-2 border-y border-border/60 py-4 text-xs text-text-muted">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-gold" />
                      {t.courses.duration}
                    </span>
                    <span className="font-medium text-text">{course.duration} • {course.lessonsCount} {t.common.lessons}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-gold" />
                      {t.courses.schedule}
                    </span>
                    <span className="font-medium text-text">{course.schedule}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-gold" />
                      {t.courses.coach}
                    </span>
                    <span className="font-medium text-text">{course.coachName}</span>
                  </div>
                </div>

                <div className="mt-5 flex items-end justify-between gap-2">
                  <div>
                    <div className="font-mono text-xl font-bold text-text">
                      {formatMoney(course.priceMonthly)}{" "}
                      <span className="font-sans text-xs font-normal text-text-muted">
                        {t.common.uzs}
                      </span>
                    </div>
                    <div className="text-[11px] text-text-subtle">
                      {course.spotsLeft} {t.common.spotsLeft}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setSelected(course)}
                      className="rounded-full border border-border px-3.5 py-2 text-xs font-semibold text-text hover:border-gold transition-colors cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                    </button>
                    <Link
                      to={`/register?course=${course.id}`}
                      className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#d4af37] to-[#c49620] px-4 py-2 text-xs font-semibold text-[#0b101b] hover:brightness-110 transition-all"
                    >
                      {t.common.enrollNow}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Curriculum Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border border-border bg-surface p-7 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-ice">
                    {t.courses.filters[selected.level]}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-text">
                    {selected.title[lang]}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full border border-border p-2 text-text-muted hover:text-text cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-sm text-text-muted">{selected.description[lang]}</p>
              <h4 className="mt-6 text-xs font-semibold uppercase tracking-widest text-gold">
                {t.courses.curriculum}
              </h4>
              <ul className="mt-3 space-y-2.5">
                {selected.topics[lang].map((topic) => (
                  <li key={topic} className="flex items-center gap-2.5 text-sm text-text">
                    <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex items-center justify-between border-t border-border pt-5">
                <div className="font-mono text-lg font-bold text-text">
                  {formatMoney(selected.priceMonthly)} {t.common.uzs}
                </div>
                <Link
                  to={`/register?course=${selected.id}`}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d4af37] to-[#c49620] px-6 py-2.5 text-sm font-semibold text-[#0b101b]"
                >
                  {t.common.enrollNow}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
