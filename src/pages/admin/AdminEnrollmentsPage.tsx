import { useAdminData } from "@/store/adminData";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Trash2 } from "lucide-react";

export function AdminEnrollmentsPage() {
  const { enrollments, updateEnrollment, deleteEnrollment } = useAdminData();
  return (
    <div>
      <h1 className="text-2xl font-bold heading text-text mb-6">Enrollment Requests</h1>
      <div className="space-y-3">
        {enrollments.map((e) => (
          <Card key={e.id} className="p-4">
            <div className="flex items-center justify-between mb-2">
              <div>
                <div className="font-semibold text-text">{e.name}</div>
                <div className="text-xs text-text-muted">{e.email} · {e.phone}</div>
              </div>
              <Badge variant={e.status === "approved" ? "success" : e.status === "rejected" ? "error" : "warning"}>{e.status}</Badge>
            </div>
            <div className="text-xs text-text-muted mb-3">Course: {e.course} · {e.createdAt}</div>
            <div className="flex gap-2">
              <Button size="sm" onClick={() => updateEnrollment(e.id, { status: "approved" })}>Approve</Button>
              <Button variant="outline" size="sm" onClick={() => updateEnrollment(e.id, { status: "rejected" })}>Reject</Button>
              <Button variant="outline" size="sm" onClick={() => updateEnrollment(e.id, { status: "pending" })}>Pending</Button>
              <Button variant="outline" size="sm" onClick={() => deleteEnrollment(e.id)}><Trash2 className="w-4 h-4" /></Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
