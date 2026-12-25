import { CheckCircle2, Trash2 } from "lucide-react";
import { useAdminDataStore } from "@/store/adminData";
import { useT } from "@/lib/useT";

export function AdminMessagesPage() {
  const { t } = useT();
  const { messages, markMessageRead, deleteMessage } = useAdminDataStore();

  return (
    <div className="space-y-6">
      <h1 className="font-serif text-3xl font-bold text-text">{t.admin.messages}</h1>
      <div className="space-y-3">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`rounded-2xl border p-5 ${
              m.read ? "border-border/70 bg-surface" : "border-gold/50 bg-gold/5"
            }`}
          >
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-serif text-lg font-bold text-text">{m.sender}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                      m.read ? "bg-surface-elevated text-text-subtle" : "bg-gold text-[#0b101b]"
                    }`}
                  >
                    {m.read ? t.admin.read : t.admin.unread}
                  </span>
                </div>
                <div className="text-xs text-text-muted">
                  {m.email} {m.phone ? `• ${m.phone}` : ""} • {m.createdAt}
                </div>
                {m.subject && <div className="text-sm font-semibold text-ice pt-1">{m.subject}</div>}
                <p className="text-sm text-text-muted leading-relaxed">{m.body}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {!m.read && (
                  <button
                    type="button"
                    onClick={() => markMessageRead(m.id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-500 cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {t.admin.markRead}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => deleteMessage(m.id)}
                  className="rounded-lg border border-border p-1.5 text-text-subtle hover:border-red-500/50 hover:text-red-400 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
