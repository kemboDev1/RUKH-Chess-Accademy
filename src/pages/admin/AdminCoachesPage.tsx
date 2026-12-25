import * as React from "react";
import { useAdminData } from "@/store/adminData";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Form";
import { Card, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Trash2, Edit, Plus } from "lucide-react";

export function AdminCoachesPage() {
  const { coaches, addCoach, updateCoach, deleteCoach } = useAdminData();
  const [editing, setEditing] = React.useState<string | null>(null);
  const [form, setForm] = React.useState({ name: "", title: "", specialization: "", experience: "", bio: "", specialties: "", image: "", rating: 4.8, students: 0, published: true });

  const resetForm = () => setForm({ name: "", title: "", specialization: "", experience: "", bio: "", specialties: "", image: "", rating: 4.8, students: 0, published: true });

  const handleSave = () => {
    const data = { ...form, specialties: form.specialties.split("\n").filter(Boolean) };
    if (editing) { updateCoach(editing, data); setEditing(null); }
    else addCoach(data);
    resetForm();
  };

  const startEdit = (c: typeof coaches[0]) => {
    setEditing(c.id);
    setForm({ name: c.name, title: c.title, specialization: c.specialization, experience: c.experience, bio: c.bio, specialties: c.specialties.join("\n"), image: c.image, rating: c.rating, students: c.students, published: c.published });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold heading text-text">Coaches Management</h1>
        <Button onClick={() => { resetForm(); setEditing(null); }}><Plus className="w-4 h-4 mr-2" /> New Coach</Button>
      </div>
      <Card className="p-6 mb-6">
        <CardTitle className="mb-4">{editing ? "Edit Coach" : "Add Coach"}</CardTitle>
        <div className="grid md:grid-cols-2 gap-4">
          <Input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Input placeholder="Specialization" value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })} />
          <Input placeholder="Experience" value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} />
          <Input placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
          <Input placeholder="Rating" type="number" step="0.1" value={form.rating} onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })} />
        </div>
        <textarea className="w-full mt-4 rounded-md border border-border bg-background px-3 py-2 text-sm" rows={3} placeholder="Bio" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
        <textarea className="w-full mt-4 rounded-md border border-border bg-background px-3 py-2 text-sm" rows={3} placeholder="Specialties (one per line)" value={form.specialties} onChange={(e) => setForm({ ...form, specialties: e.target.value })} />
        <div className="mt-4 flex gap-2">
          <Button onClick={handleSave}>{editing ? "Update" : "Create"}</Button>
          {editing && <Button variant="outline" onClick={() => { setEditing(null); resetForm(); }}>Cancel</Button>}
        </div>
      </Card>
      <div className="space-y-3">
        {coaches.map((c) => (
          <Card key={c.id} className="p-4 flex items-center justify-between">
            <div>
              <div className="font-semibold text-text">{c.name}</div>
              <div className="text-xs text-text-muted">{c.title} · {c.specialization}</div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={c.published ? "success" : "default"}>{c.published ? "Published" : "Draft"}</Badge>
              <Button variant="outline" size="sm" onClick={() => startEdit(c)}><Edit className="w-4 h-4" /></Button>
              <Button variant="outline" size="sm" onClick={() => deleteCoach(c.id)}><Trash2 className="w-4 h-4" /></Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
