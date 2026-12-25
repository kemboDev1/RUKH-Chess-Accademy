import { Trash2 } from "lucide-react";
import { useAdminDataStore } from "@/store/adminData";
import { useT } from "@/lib/useT";

export function AdminCoachesPage() {
  const { t, lang } = useT();
  const { coaches, deleteCoach } = useAdminDataStore();

  return (
    <div className="space-y-6">
      <h1 className="font-serif text-3xl font-bold text-text">{t.admin.coaches}</h1>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {coaches.map((coach) => (
          <div key={coach.id} className="overflow-hidden rounded-2xl border border-border/80 bg-surface">
            <img src={coach.image} alt={coach.name} className="aspect-[4/3] w-full object-cover object-top" />
            <div className="p-5 flex items-start justify-between gap-3">
              <div>
                <div className="font-mono text-xs font-semibold text-gold">{coach.title} • {coach.rating}</div>
                <h3 className="font-serif text-xl font-bold text-text">{coach.name}</h3>
                <p className="mt-1 text-xs text-text-muted">{coach.specialty[lang]}</p>
              </div>
              <button
                type="button"
                onClick={() => deleteCoach(coach.id)}
                className="rounded-lg border border-border p-2 text-text-subtle hover:border-red-500/50 hover:text-red-400 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
