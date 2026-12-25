import { useState, type FormEvent } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Crown, Snowflake, Sparkles } from "lucide-react";
import { useT } from "@/lib/useT";
import { useAdminDataStore } from "@/store/adminData";
import type { CourseLevel } from "@/types";

export function RegisterPage() {
  const { t, lang } = useT();
  const [params] = useSearchParams();
  const preselectedCourse = params.get("course") ?? "";
  const { courses, addEnrollment } = useAdminDataStore();

  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    age: "14",
    phone: "+998 ",
    email: "",
    courseId: preselectedCourse || courses[0]?.id || "",
    level: "beginner" as CourseLevel,
    preferredTime: "evening" as "morning" | "afternoon" | "evening" | "weekend",
    notes: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim()) return;
    const chosen = courses.find((c) => c.id === form.courseId);
    addEnrollment({
      fullName: form.fullName.trim(),
      age: Number(form.age) || 12,
      phone: form.phone.trim(),
      email: form.email.trim(),
      courseId: form.courseId,
      courseName: chosen ? chosen.title.uz : "General",
      level: form.level,
      preferredTime: form.preferredTime,
      notes: form.notes.trim(),
    });
    setSubmitted(true);
  };

  return (
    <div className="pt-28 pb-24 sm:pt-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Left Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-ice/35 bg-ice/10 px-3.5 py-1 text-xs font-semibold text-ice">
              <Snowflake className="h-3.5 w-3.5" />
              {t.register.tag}
            </div>
            <h1 className="font-serif text-4xl font-bold text-text sm:text-5xl">
              {t.register.title}
            </h1>
            <p className="text-sm leading-relaxed text-text-muted sm:text-base">
              {t.register.subtitle}
            </p>

            <div className="space-y-3 pt-2">
              {[t.register.promise1, t.register.promise2, t.register.promise3].map((p) => (
                <div key={p} className="flex items-start gap-3 rounded-2xl border border-border/70 bg-surface/70 p-4">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span className="text-sm text-text">{p}</span>
                </div>
              ))}
            </div>

            <div className="overflow-hidden rounded-3xl border border-border/80">
              <img
                src="/images/academy-hall.jpg"
                alt="Academy Hall"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="rounded-[2rem] border border-border/80 bg-surface p-7 sm:p-10 shadow-2xl">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/15 text-emerald-500">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h2 className="font-serif text-3xl font-bold text-text">
                    {t.register.successTitle}
                  </h2>
                  <p className="mt-3 max-w-md text-sm text-text-muted">
                    {t.register.successDesc}
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ ...form, fullName: "", notes: "" });
                      }}
                      className="rounded-full border border-border px-6 py-2.5 text-sm font-semibold text-text hover:border-gold cursor-pointer"
                    >
                      {t.register.registerAnother}
                    </button>
                    <Link
                      to="/play"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d4af37] to-[#c49620] px-6 py-2.5 text-sm font-semibold text-[#0b101b]"
                    >
                      {t.nav.play}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center gap-2.5 border-b border-border/60 pb-4">
                    <Crown className="h-5 w-5 text-gold" />
                    <span className="font-serif text-xl font-semibold text-text">
                      {t.register.title}
                    </span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-xs font-semibold text-text-muted">
                        {t.register.fullName} *
                      </label>
                      <input
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder={t.register.fullNamePh}
                        className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none focus:border-gold transition-colors"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-text-muted">
                        {t.register.age} *
                      </label>
                      <input
                        type="number"
                        min={5}
                        max={99}
                        required
                        value={form.age}
                        onChange={(e) => setForm({ ...form, age: e.target.value })}
                        className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none focus:border-gold transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-text-muted">
                        {t.register.phone} *
                      </label>
                      <input
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+998 90 123 45 67"
                        className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none focus:border-gold transition-colors"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-text-muted">
                        {t.register.email}
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none focus:border-gold transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-text-muted">
                        {t.register.course}
                      </label>
                      <select
                        value={form.courseId}
                        onChange={(e) => setForm({ ...form, courseId: e.target.value })}
                        className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none focus:border-gold transition-colors"
                      >
                        {courses.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.title[lang]}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-text-muted">
                        {t.register.level}
                      </label>
                      <select
                        value={form.level}
                        onChange={(e) =>
                          setForm({ ...form, level: e.target.value as CourseLevel })
                        }
                        className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none focus:border-gold transition-colors"
                      >
                        <option value="beginner">{t.courses.filters.beginner}</option>
                        <option value="intermediate">{t.courses.filters.intermediate}</option>
                        <option value="advanced">{t.courses.filters.advanced}</option>
                        <option value="kids">{t.courses.filters.kids}</option>
                        <option value="private">{t.courses.filters.private}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-text-muted">
                      {t.register.preferredTime}
                    </label>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {(["morning", "afternoon", "evening", "weekend"] as const).map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setForm({ ...form, preferredTime: slot })}
                          className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition-all cursor-pointer ${
                            form.preferredTime === slot
                              ? "border-gold bg-gold/15 text-gold"
                              : "border-border bg-bg text-text-muted hover:text-text"
                          }`}
                        >
                          {t.register[slot].split(" (")[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-text-muted">
                      {t.register.notes}
                    </label>
                    <textarea
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder={t.register.notesPh}
                      className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none focus:border-gold transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e2c25c] to-[#c49620] px-6 py-4 text-sm font-semibold text-[#0b101b] shadow-lg shadow-gold/25 hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer"
                  >
                    {t.register.submitBtn}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
