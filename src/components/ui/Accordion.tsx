import * as React from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionProps {
  items: { id: string; title: string; content: React.ReactNode }[];
  className?: string;
}
export function Accordion({ items, className }: AccordionProps) {
  const [open, setOpen] = React.useState<string | null>(null);
  return (
    <div className={cn("space-y-2", className)}>
      {items.map((item) => {
        const isOpen = open === item.id;
        return (
          <div key={item.id} className="border border-border rounded-lg overflow-hidden shadow-sm">
            <button
              onClick={() => setOpen(isOpen ? null : item.id)}
              className="flex w-full items-center justify-between px-4 py-3 text-left bg-surface hover:bg-accent-soft/30 transition-colors focus:outline-none"
            >
              <span className="text-sm font-medium text-text">{item.title}</span>
              <ChevronDown className={cn("w-4 h-4 transition-transform", isOpen ? "rotate-180" : "")} />
            </button>
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="overflow-hidden bg-card border-t border-border"
            >
              <div className="px-4 py-4">{item.content}</div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
Accordion.displayName = "Accordion";
