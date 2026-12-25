import * as React from "react";
import { motion } from "framer-motion";
import { CheckCircle, AlertCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastType = "success" | "error" | "info";

interface ToastItem {
  id: string;
  type: ToastType;
  title: string;
  description?: string;
}

const ToastContext = React.createContext<{
  add: (item: Omit<ToastItem, "id">) => void;
  remove: (id: string) => void;
} | null>(null);

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

export interface ToastProviderProps {
  children: React.ReactNode;
}
export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);

  const add = (item: Omit<ToastItem, "id">) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { ...item, id }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 5000);
  };

  const remove = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const icon = (type: ToastType) => {
    switch (type) {
      case "success": return <CheckCircle className="w-5 h-5 text-success" />;
      case "error": return <AlertCircle className="w-5 h-5 text-error" />;
      default: return <Info className="w-5 h-5 text-info" />;
    }
  };

  const color = (type: ToastType) => {
    switch (type) {
      case "success": return "bg-success/10 border-success/20 text-success";
      case "error": return "bg-error/10 border-error/20 text-error";
      default: return "bg-info/10 border-info/20 text-info";
    }
  };

  return (
    <ToastContext.Provider value={{ add, remove }}>
      {children}
      <div className="fixed top-6 right-6 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 100, opacity: 0 }}
            className={cn("pointer-events-auto flex items-center gap-3 rounded-lg border px-4 py-3 shadow-lg", color(t.type))}
          >
            {icon(t.type)}
            <div className="text-sm">
              <div className="font-semibold">{t.title}</div>
              {t.description && <div className="text-xs opacity-80">{t.description}</div>}
            </div>
          </motion.div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export interface ToastTriggerProps {
  onClick: () => void;
  children: React.ReactNode;
}
export function ToastTrigger({ onClick, children }: ToastTriggerProps) {
  return <button onClick={onClick} className="text-sm underline">{children}</button>;
}
ToastTrigger.displayName = "ToastTrigger";
