import { useState } from "react";
import { Check, Trash2, X } from "lucide-react";
import { useAdminDataStore } from "@/store/adminData";
import { useT } from "@/lib/useT";
import type { EnrollmentStatus } from "@/types";

export function AdminEnrollmentsPage() {
  const { t } = useT();
  const { enrollments, updateEnrollmentStatus, deleteEnrollment } = useAdminDataStore();
  const [filter, setFilter] = useState<"all" | EnrollmentStatus>("all");

  const list = filter === "all" ? enrollments : enrollments.filter((e) => e.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h1 className="font-serif text-3xl font-bold text-text">{t.admin.enrollments}</h1>
        <div className="flex flex-wrap gap-1.5">
          {(["all", "pending", "approved", "rejected"] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                filter === status
                  ? "bg-gold text-[#0b101b]"
                  : "border border-border bg-surface text-text-muted hover:text-text"
              }`}
            >
              {status === "all" ? t.common.all : t.admin[status]}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {list.map((enr) => (
          <div
            key={enr.id}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-border/80 bg-surface p-5 md:flex-row md:items-center"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-serif text-lg font-bold text-text">{enr.fullName}</span>
                <span className="rounded-full bg-surface-elevated px-2.5 py-0.5 text-[11px] text-text-muted">
                  {enr.age} y
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase ${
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
              <div className="text-xs text-text-muted">
                <span className="font-medium text-ice">{enr.courseName}</span> • {enr.phone}
                {enr.email ? ` • ${enr.email}` : ""} • {enr.createdAt}
              </div>
              {enr.notes && (
                <p className="text-xs italic text-text-subtle">“{enr.notes}”</p>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {enr.status !== "approved" && (
                <button
                  type="button"
                  onClick={() => updateEnrollmentStatus(enr.id, "approved")}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-3 py-2 text-xs font-semibold text-emerald-500 hover:bg-emerald-500/25 cursor-pointer"
                >
                  <Check className="h-3.5 w-3.5" />
                  {t.admin.approve}
                </button>
              )}
              {enr.status !== "rejected" && (
                <button
                  type="button"
                  onClick={() => updateEnrollmentStatus(enr.id, "rejected")}
                  className="inline-flex items-center gap-1 rounded-lg bg-amber-500/15 px-3 py-2 text-xs font-semibold text-amber-500 hover:bg-amber-500/25 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                  {t.admin.reject}
                </button>
              )}
              <button
                type="button"
                onClick={() => deleteEnrollment(enr.id)}
                className="rounded-lg border border-border p-2 text-text-subtle hover:border-red-500/50 hover:text-red-400 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
