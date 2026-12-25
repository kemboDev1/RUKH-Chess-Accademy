import { useState, type FormEvent } from "react";
import { CheckCircle2, RotateCcw, Save } from "lucide-react";
import { useAdminDataStore } from "@/store/adminData";
import { useUIStore } from "@/store/ui";
import { useT } from "@/lib/useT";

export function AdminSettingsPage() {
  const { t } = useT();
  const {
    academyPhone,
    academyEmail,
    academyAddress,
    updateSettings,
    resetDemoData,
  } = useAdminDataStore();
  const { snowEnabled, setSnowEnabled } = useUIStore();

  const [phone, setPhone] = useState(academyPhone);
  const [email, setEmail] = useState(academyEmail);
  const [address, setAddress] = useState(academyAddress);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    updateSettings({ academyPhone: phone, academyEmail: email, academyAddress: address });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="font-serif text-3xl font-bold text-text">{t.admin.settings}</h1>

      <form onSubmit={handleSave} className="space-y-4 rounded-3xl border border-border/80 bg-surface p-6">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-text-muted">
            {t.admin.academyPhone}
          </label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-text-muted">
            {t.admin.academyEmail}
          </label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-text-muted">
            {t.admin.academyAddress}
          </label>
          <input
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none focus:border-gold"
          />
        </div>

        <label className="flex items-center justify-between rounded-xl border border-border bg-bg px-4 py-3 cursor-pointer">
          <span className="text-sm font-medium text-text">{t.common.snowOn}</span>
          <input
            type="checkbox"
            checked={snowEnabled}
            onChange={(e) => setSnowEnabled(e.target.checked)}
            className="h-4 w-4 accent-[#d4af37]"
          />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#c49620] px-6 py-2.5 text-sm font-semibold text-[#0b101b] cursor-pointer"
          >
            <Save className="h-4 w-4" />
            {t.common.save}
          </button>
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-xs font-semibold text-text-muted hover:border-red-500/50 hover:text-red-400 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t.admin.resetData}
          </button>
        </div>

        {saved && (
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-500">
            <CheckCircle2 className="h-4 w-4" />
            {t.admin.savedToast}
          </div>
        )}
      </form>
    </div>
  );
}
