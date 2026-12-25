import { useAdminData } from "@/store/adminData";
import { Card, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Users, BookOpen, Trophy, FileText, Mail } from "lucide-react";

export function AdminDashboardPage() {
  const data = useAdminData();
  const stats = [
    { label: "Total students", value: data.students.length, icon: <Users className="w-5 h-5" />, color: "text-accent" },
    { label: "Available courses", value: data.courses.filter((c) => c.published).length, icon: <BookOpen className="w-5 h-5" />, color: "text-success" },
    { label: "Registered coaches", value: data.coaches.filter((c) => c.published).length, icon: <Users className="w-5 h-5" />, color: "text-info" },
    { label: "Upcoming tournaments", value: data.tournaments.filter((t) => t.published).length, icon: <Trophy className="w-5 h-5" />, color: "text-warning" },
    { label: "New enrollments", value: data.enrollments.filter((e) => e.status === "pending").length, icon: <FileText className="w-5 h-5" />, color: "text-accent" },
    { label: "Unread messages", value: data.messages.filter((m) => !m.read).length, icon: <Mail className="w-5 h-5" />, color: "text-error" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold heading text-text mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {stats.map((s) => (
          <Card key={s.label} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-muted">{s.label}</p>
                <p className="text-3xl font-bold text-text mt-2">{s.value}</p>
              </div>
              <div className={s.color}>{s.icon}</div>
            </div>
          </Card>
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <CardTitle className="mb-4">Recent Enrollments</CardTitle>
          {data.enrollments.slice(0, 5).map((e) => (
            <div key={e.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <div>
                <p className="text-sm font-medium text-text">{e.name}</p>
                <p className="text-xs text-text-muted">{e.course}</p>
              </div>
              <Badge variant={e.status === "approved" ? "success" : e.status === "rejected" ? "error" : "warning"}>
                {e.status}
              </Badge>
            </div>
          ))}
        </Card>
        <Card className="p-6">
          <CardTitle className="mb-4">Recent Messages</CardTitle>
          {data.messages.slice(0, 5).map((m) => (
            <div key={m.id} className="py-2 border-b border-border last:border-0">
              <p className="text-sm font-medium text-text">{m.name}</p>
              <p className="text-xs text-text-muted truncate">{m.message}</p>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
