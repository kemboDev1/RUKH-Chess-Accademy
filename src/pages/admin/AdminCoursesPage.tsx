import { useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useAdminDataStore } from "@/store/adminData";
import { useT } from "@/lib/useT";
import { formatMoney } from "@/lib/translations";

export function AdminCoursesPage() {
  const { t, lang } = useT();
  const { courses, addCourse, deleteCourse } = useAdminDataStore();
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("850000");
  const [duration, setDuration] = useState("3 oy");
  const [schedule, setSchedule] = useState("Du / Cho / Ju • 17:00");

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addCourse({
      slug: title.toLowerCase().replace(/\s+/g, "-"),
      title: { uz: title, ru: title, en: title },
      description: {
        uz: "Akademiyamizning maxsus tayyorlov kursi.",
        ru: "Специальный учебный курс нашей академии.",
        en: "A specialized training course at RUKH Academy.",
      },
      level: "intermediate",
      duration,
      schedule,
      lessonsCount: 36,
      priceMonthly: Number(price) || 800000,
      spotsLeft: 8,
      coachName: "GM Rustam Alimov",
      topics: {
        uz: ["Strategiya", "Taktika", "Endshpil"],
        ru: ["Стратегия", "Тактика", "Эндшпиль"],
        en: ["Strategy", "Tactics", "Endgames"],
      },
    });
    setTitle("");
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-serif text-3xl font-bold text-text">{t.admin.courses}</h1>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#d4af37] to-[#c49620] px-4 py-2 text-xs font-semibold text-[#0b101b] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          {t.admin.addCourse}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="grid gap-3 rounded-2xl border border-gold/40 bg-surface p-5 sm:grid-cols-2 lg:grid-cols-5">
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t.admin.courseTitleUz}
            className="rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text outline-none focus:border-gold"
          />
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder={t.admin.coursePrice}
            className="rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text outline-none focus:border-gold"
          />
          <input
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder={t.admin.courseDuration}
            className="rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text outline-none focus:border-gold"
          />
          <input
            value={schedule}
            onChange={(e) => setSchedule(e.target.value)}
            placeholder={t.admin.courseSchedule}
            className="rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text outline-none focus:border-gold"
          />
          <button
            type="submit"
            className="rounded-xl bg-gold px-4 py-2.5 text-sm font-semibold text-[#0b101b] cursor-pointer"
          >
            {t.common.save}
          </button>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {courses.map((c) => (
          <div key={c.id} className="flex items-start justify-between gap-4 rounded-2xl border border-border/80 bg-surface p-5">
            <div>
              <span className="rounded-full bg-ice/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-ice">
                {t.courses.filters[c.level]}
              </span>
              <h3 className="mt-2 font-serif text-xl font-bold text-text">{c.title[lang]}</h3>
              <div className="mt-1 text-xs text-text-muted">{c.schedule} • {c.duration}</div>
              <div className="mt-3 font-mono text-base font-bold text-gold">
                {formatMoney(c.priceMonthly)} {t.common.uzs}
              </div>
            </div>
            <button
              type="button"
              onClick={() => deleteCourse(c.id)}
              className="rounded-lg border border-border p-2 text-text-subtle hover:border-red-500/50 hover:text-red-400 cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
