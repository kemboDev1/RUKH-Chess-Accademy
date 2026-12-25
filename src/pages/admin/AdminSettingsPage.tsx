import * as React from "react";
import { useAdminData } from "@/store/adminData";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Form";
import { Card, CardTitle } from "@/components/ui/Card";

export function AdminSettingsPage() {
  const { settings, updateSettings } = useAdminData();
  const [form, setForm] = React.useState(settings);

  React.useEffect(() => setForm(settings), [settings]);

  const handleSave = () => updateSettings(form);

  return (
    <div>
      <h1 className="text-2xl font-bold heading text-text mb-6">Website Settings</h1>
      <Card className="p-6">
        <CardTitle className="mb-4">General Settings</CardTitle>
        <div className="grid md:grid-cols-2 gap-4">
          <Input placeholder="Academy name" value={form.academyName} onChange={(e) => setForm({ ...form, academyName: e.target.value })} />
          <Input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <Input placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          <Input placeholder="Default language" value={form.defaultLanguage} onChange={(e) => setForm({ ...form, defaultLanguage: e.target.value })} />
          <Input placeholder="Default theme" value={form.defaultTheme} onChange={(e) => setForm({ ...form, defaultTheme: e.target.value })} />
        </div>
        <textarea className="w-full mt-4 rounded-md border border-border bg-background px-3 py-2 text-sm" rows={3} placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <div className="mt-4">
          <Button onClick={handleSave}>Save Settings</Button>
        </div>
      </Card>
    </div>
  );
}
