import * as React from "react";
import { useAdminData } from "@/store/adminData";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Form";
import { Card, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Trash2, Plus, Search } from "lucide-react";

export function AdminStudentsPage() {
  const { students, addStudent, updateStudent, deleteStudent } = useAdminData();
  const [search, setSearch] = React.useState("");
  const [form, setForm] = React.useState({ name: "", email: "", phone: "", enrolledCourse: "beginner", status: "active" as "active" | "inactive" });
  const filtered = students.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()));

  const handleAdd = () => {
    if (!form.name) return;
    addStudent({ ...form, createdAt: new Date().toISOString().slice(0, 10) });
    setForm({ name: "", email: "", phone: "", enrolledCourse: "beginner", status: "active" });
  };

  return (
    <div>
      <h1 className="text-2xl font-bold heading text-text mb-6">Students Management</h1>
      <Card className="p-6 mb-6">
        <CardTitle className="mb-4">Add Student</CardTitle>
        <div className="grid md:grid-cols-4 gap-4">
          <Input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <Button onClick={handleAdd}><Plus className="w-4 h-4 mr-2" /> Add</Button>
        </div>
      </Card>
      <div className="mb-4 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
        <Input className="pl-10" placeholder="Search students..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <div className="space-y-3">
        {filtered.map((s) => (
          <Card key={s.id} className="p-4 flex items-center justify-between">
            <div>
              <div className="font-semibold text-text">{s.name}</div>
              <div className="text-xs text-text-muted">{s.email} · {s.enrolledCourse}</div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={s.status === "active" ? "success" : "default"}>{s.status}</Badge>
              <Button variant="outline" size="sm" onClick={() => updateStudent(s.id, { status: s.status === "active" ? "inactive" : "active" })}>
                Toggle
              </Button>
              <Button variant="outline" size="sm" onClick={() => deleteStudent(s.id)}><Trash2 className="w-4 h-4" /></Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
