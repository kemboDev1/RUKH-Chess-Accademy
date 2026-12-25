import * as React from "react";
import { useAdminData } from "@/store/adminData";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Form";
import { Card, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Trash2, Edit, Plus } from "lucide-react";

export function AdminCoursesPage() {
  const { courses, addCourse, updateCourse, deleteCourse } = useAdminData();
  const [editing, setEditing] = React.useState<string | null>(null);
  const [form, setForm] = React.useState({ title: "", description: "", shortDescription: "", level: "beginner" as "beginner" | "intermediate" | "advanced" | "professional", ageGroup: "6+ years", duration: "8 weeks", price: "$120", lessons: 16, features: "", outcomes: "", published: true });

  const resetForm = () => setForm({ title: "", description: "", shortDescription: "", level: "beginner", ageGroup: "6+ years", duration: "8 weeks", price: "$120", lessons: 16, features: "", outcomes: "", published: true });

  const handleSave = () => {
    const data = {
      ...form,
      features: form.features.split("\n").filter(Boolean),
      outcomes: form.outcomes.split("\n").filter(Boolean),
    };
    if (editing) {
      updateCourse(editing, data);
      setEditing(null);
    } else {
      addCourse(data);
    }
    resetForm();
  };

  const startEdit = (c: typeof courses[0]) => {
    setEditing(c.id);
    setForm({
      title: c.title,
      description: c.description,
      shortDescription: c.shortDescription,
      level: c.level,
      ageGroup: c.ageGroup,
      duration: c.duration,
      price: c.price,
      lessons: c.lessons,
      features: c.features.join("\n"),
      outcomes: c.outcomes.join("\n"),
      published: c.published,
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold heading text-text">Courses Management</h1>
        <Button onClick={() => { resetForm(); setEditing(null); }}>
          <Plus className="w-4 h-4 mr-2" /> New Course
        </Button>
      </div>
      <Card className="p-6 mb-6">
        <CardTitle className="mb-4">{editing ? "Edit Course" : "Add Course"}</CardTitle>
        <div className="grid md:grid-cols-2 gap-4">
          <Input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Input placeholder="Short description" value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} />
          <Input placeholder="Age group" value={form.ageGroup} onChange={(e) => setForm({ ...form, ageGroup: e.target.value })} />
          <Input placeholder="Duration" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
          <Input placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          <Input placeholder="Lessons" type="number" value={form.lessons} onChange={(e) => setForm({ ...form, lessons: Number(e.target.value) })} />
        </div>
        <textarea className="w-full mt-4 rounded-md border border-border bg-background px-3 py-2 text-sm" rows={3} placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <textarea className="w-full mt-4 rounded-md border border-border bg-background px-3 py-2 text-sm" rows={3} placeholder="Features (one per line)" value={form.features} onChange={(e) => setForm({ ...form, features: e.target.value })} />
        <textarea className="w-full mt-4 rounded-md border border-border bg-background px-3 py-2 text-sm" rows={3} placeholder="Outcomes (one per line)" value={form.outcomes} onChange={(e) => setForm({ ...form, outcomes: e.target.value })} />
        <div className="mt-4 flex gap-2">
          <Button onClick={handleSave}>{editing ? "Update" : "Create"}</Button>
          {editing && <Button variant="outline" onClick={() => { setEditing(null); resetForm(); }}>Cancel</Button>}
        </div>
      </Card>
      <div className="space-y-3">
        {courses.map((c) => (
          <Card key={c.id} className="p-4 flex items-center justify-between">
            <div>
              <div className="font-semibold text-text">{c.title}</div>
              <div className="text-xs text-text-muted">{c.level} · {c.duration} · {c.price}</div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={c.published ? "success" : "default"}>{c.published ? "Published" : "Draft"}</Badge>
              <Button variant="outline" size="sm" onClick={() => startEdit(c)}>
                <Edit className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={() => deleteCourse(c.id)}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
