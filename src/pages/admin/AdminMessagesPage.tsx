import { useAdminData } from "@/store/adminData";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Trash2, Mail } from "lucide-react";

export function AdminMessagesPage() {
  const { messages, updateMessage, deleteMessage } = useAdminData();
  return (
    <div>
      <h1 className="text-2xl font-bold heading text-text mb-6">Contact Messages</h1>
      <div className="space-y-3">
        {messages.map((m) => (
          <Card key={m.id} className="p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-text-muted" />
                <div className="font-semibold text-text">{m.name}</div>
              </div>
              <Badge variant={m.read ? "default" : "warning"}>{m.read ? "Read" : "Unread"}</Badge>
            </div>
            <div className="text-xs text-text-muted mb-1">{m.email} · {m.subject} · {m.createdAt}</div>
            <p className="text-sm text-text-muted mb-3">{m.message}</p>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => updateMessage(m.id, { read: !m.read })}>
                {m.read ? "Mark Unread" : "Mark Read"}
              </Button>
              <Button size="sm" variant="outline" onClick={() => deleteMessage(m.id)}><Trash2 className="w-4 h-4" /></Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
