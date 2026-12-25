import { useState, type FormEvent } from "react";
import { Calendar, Plus, Trash2, Trophy } from "lucide-react";
import { useAdminDataStore } from "@/store/adminData";
import { useT } from "@/lib/useT";

export function AdminTournamentsPage() {
  const { t, lang } = useT();
  const { tournaments, addTournament, deleteTournament } = useAdminDataStore();
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("2027-02-14");
  const [prizePool, setPrizePool] = useState("15 000 000 UZS");

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTournament({
      title: { uz: title, ru: title, en: title },
      date,
      timeControl: "10+5 Rapid",
      prizePool,
      participants: 0,
      maxParticipants: 64,
      status: "upcoming",
    });
    setTitle("");
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-serif text-3xl font-bold text-text">{t.admin.tournaments}</h1>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#d4af37] to-[#c49620] px-4 py-2 text-xs font-semibold text-[#0b101b] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          {t.admin.addTournament}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="grid gap-3 rounded-2xl border border-gold/40 bg-surface p-5 sm:grid-cols-4">
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t.admin.tournamentTitleUz}
            className="rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text outline-none focus:border-gold"
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text outline-none focus:border-gold"
          />
          <input
            value={prizePool}
            onChange={(e) => setPrizePool(e.target.value)}
            placeholder={t.admin.tournamentPrize}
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
        {tournaments.map((tr) => (
          <div key={tr.id} className="flex items-start justify-between gap-4 rounded-2xl border border-border/80 bg-surface p-5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <Trophy className="h-4 w-4 text-gold" />
                <span className="font-mono text-xs uppercase text-ice">{tr.timeControl}</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-text">{tr.title[lang]}</h3>
              <div className="flex items-center gap-3 text-xs text-text-muted">
                <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {tr.date}</span>
                <span className="font-mono font-semibold text-gold">{tr.prizePool}</span>
              </div>
              <div className="text-xs text-text-subtle">
                {tr.participants}/{tr.maxParticipants} • {tr.status}
              </div>
            </div>
            <button
              type="button"
              onClick={() => deleteTournament(tr.id)}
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
