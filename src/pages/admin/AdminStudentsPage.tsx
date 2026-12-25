import { useState } from "react";
import { Search, Trash2 } from "lucide-react";
import { useAdminDataStore } from "@/store/adminData";
import { useT } from "@/lib/useT";

export function AdminStudentsPage() {
  const { t } = useT();
  const { students, deleteStudent } = useAdminDataStore();
  const [query, setQuery] = useState("");

  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.courseTitle.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h1 className="font-serif text-3xl font-bold text-text">{t.admin.students}</h1>
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-subtle" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.common.search}
            className="w-full rounded-xl border border-border bg-surface py-2 pl-9 pr-3 text-sm text-text outline-none focus:border-gold"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border/80 bg-surface">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="border-b border-border/70 bg-surface-elevated text-xs uppercase text-text-subtle">
            <tr>
              <th className="px-5 py-3.5 font-semibold">{t.register.fullName}</th>
              <th className="px-5 py-3.5 font-semibold">{t.coaches.rating}</th>
              <th className="px-5 py-3.5 font-semibold">{t.admin.courses}</th>
              <th className="px-5 py-3.5 font-semibold">{t.register.phone}</th>
              <th className="px-5 py-3.5 text-right font-semibold"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {filtered.map((st) => (
              <tr key={st.id} className="hover:bg-surface-elevated/40 transition-colors">
                <td className="px-5 py-3.5 font-semibold text-text">
                  {st.name} <span className="ml-1 text-xs font-normal text-text-subtle">({st.age})</span>
                </td>
                <td className="px-5 py-3.5 font-mono text-gold font-semibold">{st.rating}</td>
                <td className="px-5 py-3.5 text-text-muted">{st.courseTitle}</td>
                <td className="px-5 py-3.5 font-mono text-xs text-text-muted">{st.phone}</td>
                <td className="px-5 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => deleteStudent(st.id)}
                    className="rounded-lg border border-border p-1.5 text-text-subtle hover:border-red-500/50 hover:text-red-400 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
