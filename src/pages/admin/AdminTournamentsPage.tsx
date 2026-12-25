import * as React from "react";
import { useAdminData } from "@/store/adminData";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Form";
import { Card, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Trash2, Plus, Edit } from "lucide-react";

export function AdminTournamentsPage() {
  const { tournaments, addTournament, updateTournament, deleteTournament } = useAdminData();
  const [editing, setEditing] = React.useState<string | null>(null);
  const [form, setForm] = React.useState({ title: "", date: "", location: "", type: "tournament" as "tournament" | "workshop" | "event", description: "", published: true });
  const resetForm = () => setForm({ title: "", date: "", location: "", type: "tournament", description: "", published: true });
  const handleSave = () => {
    if (editing) { updateTournament(editing, form); setEditing(null); }
    else addTournament(form);
    resetForm();
  };
  const startEdit = (t: typeof tournaments[0]) => { setEditing(t.id); setForm({ title: t.title, date: t.date, location: t.location, type: t.type, description: t.description, published: t.published }); };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold heading text-text">Tournaments & Events</h1>
        <Button onClick={() => { resetForm(); setEditing(null); }}><Plus className="w-4 h-4 mr-2" /> New Event</Button>
      </div>
      <Card className="p-6 mb-6">
        <CardTitle className="mb-4">{editing ? "Edit Event" : "Add Event"}</CardTitle>
        <div className="grid md:grid-cols-2 gap-4">
          <Input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Input placeholder="Date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          <Input placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          <select className="rounded-md border border-border bg-background px-3 py-2 text-sm" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as any })}>
            <option value="tournament">Tournament</option>
            <option value="workshop">Workshop</option>
            <option value="event">Event</option>
          </select>
        </div>
        <textarea className="w-full mt-4 rounded-md border border-border bg-background px-3 py-2 text-sm" rows={3} placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <div className="mt-4 flex gap-2">
          <Button onClick={handleSave}>{editing ? "Update" : "Create"}</Button>
          {editing && <Button variant="outline" onClick={() => { setEditing(null); resetForm(); }}>Cancel</Button>}
        </div>
      </Card>
      <div className="space-y-3">
        {tournaments.map((t) => (
          <Card key={t.id} className="p-4 flex items-center justify-between">
            <div>
              <div className="font-semibold text-text">{t.title}</div>
              <div className="text-xs text-text-muted">{t.date} · {t.location}</div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={t.published ? "success" : "default"}>{t.published ? "Published" : "Draft"}</Badge>
              <Button variant="outline" size="sm" onClick={() => startEdit(t)}><Edit className="w-4 h-4" /></Button>
              <Button variant="outline" size="sm" onClick={() => deleteTournament(t.id)}><Trash2 className="w-4 h-4" /></Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
