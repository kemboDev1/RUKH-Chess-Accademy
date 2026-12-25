import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { IconButton } from "./IconButton";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
}

const sizes: Record<string, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
};

export function Modal({ open, onClose, title, description, children, size = "md" }: ModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={cn(
              "fixed left-[50%] top-[50%] z-50 w-full translate-x-[-50%] translate-y-[-50%] rounded-xl bg-card border border-border shadow-xl p-6",
              sizes[size]
            )}
          >
            {title && (
              <div className="flex items-center gap-2 mb-2">
                <IconButton variant="ghost" size="sm" onClick={onClose}>
                  <X className="w-4 h-4" />
                </IconButton>
                <h2 className="text-xl font-semibold heading">{title}</h2>
              </div>
            )}
            {description && <p className="text-sm text-text-muted mb-6">{description}</p>}
            <div className="relative">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  position?: "left" | "right";
  children: React.ReactNode;
}

export function Drawer({ open, onClose, title, position = "right", children }: DrawerProps) {
  const enterX = position === "left" ? "-100%" : "100%";
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: enterX }}
            animate={{ x: 0 }}
            exit={{ x: enterX }}
            className={cn(
              "fixed inset-y-0 z-50 w-full max-w-md rounded-none bg-card border-l border-border shadow-xl flex flex-col",
              position === "left" ? "left-0" : "right-0"
            )}
          >
            <div className="flex items-center justify-between p-6 border-b border-border bg-surface">
              {title && <h2 className="text-lg font-semibold heading">{title}</h2>}
              <IconButton variant="ghost" size="sm" onClick={onClose}>
                <X className="w-4 h-4" />
              </IconButton>
            </div>
            <div className="flex-1 overflow-y-auto p-6">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
