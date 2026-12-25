import * as React from "react";
import { useAdminData } from "@/store/adminData";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Form";
import { Card, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Trash2, Plus, Edit } from "lucide-react";

export function AdminTestimonialsPage() {
  const { testimonials, addTestimonial, updateTestimonial, deleteTestimonial } = useAdminData();
  const [editing, setEditing] = React.useState<string | null>(null);
  const [form, setForm] = React.useState({ name: "", role: "", content: "", rating: 5, image: "", published: true });
  const resetForm = () => setForm({ name: "", role: "", content: "", rating: 5, image: "", published: true });
  const handleSave = () => {
    if (editing) { updateTestimonial(editing, form); setEditing(null); }
    else addTestimonial(form);
    resetForm();
  };
  const startEdit = (t: typeof testimonials[0]) => { setEditing(t.id); setForm({ name: t.name, role: t.role, content: t.content, rating: t.rating, image: t.image, published: t.published }); };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold heading text-text">Testimonials Management</h1>
        <Button onClick={() => { resetForm(); setEditing(null); }}><Plus className="w-4 h-4 mr-2" /> New Testimonial</Button>
      </div>
      <Card className="p-6 mb-6">
        <CardTitle className="mb-4">{editing ? "Edit Testimonial" : "Add Testimonial"}</CardTitle>
        <div className="grid md:grid-cols-2 gap-4">
          <Input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input placeholder="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
          <Input placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
          <Input placeholder="Rating" type="number" value={form.rating} onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })} />
        </div>
        <textarea className="w-full mt-4 rounded-md border border-border bg-background px-3 py-2 text-sm" rows={3} placeholder="Content" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
        <div className="mt-4 flex gap-2">
          <Button onClick={handleSave}>{editing ? "Update" : "Create"}</Button>
          {editing && <Button variant="outline" onClick={() => { setEditing(null); resetForm(); }}>Cancel</Button>}
        </div>
      </Card>
      <div className="space-y-3">
        {testimonials.map((t) => (
          <Card key={t.id} className="p-4 flex items-center justify-between">
            <div>
              <div className="font-semibold text-text">{t.name}</div>
              <div className="text-xs text-text-muted truncate max-w-md">{t.content}</div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={t.published ? "success" : "default"}>{t.published ? "Published" : "Draft"}</Badge>
              <Button variant="outline" size="sm" onClick={() => startEdit(t)}><Edit className="w-4 h-4" /></Button>
              <Button variant="outline" size="sm" onClick={() => deleteTestimonial(t.id)}><Trash2 className="w-4 h-4" /></Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
