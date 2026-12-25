import * as React from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

export interface NavItemProps {
  href: string;
  label: string;
  icon: React.ReactNode;
  active?: boolean;
}
export function NavItem({ href, label, icon, active }: NavItemProps) {
  const navigate = useNavigate();
  const isActive = active;
  return (
    <button
      onClick={() => navigate(href)}
      className={cn(
        "flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left",
        isActive
          ? "bg-accent text-accent-soft shadow-sm"
          : "text-text-muted hover:bg-surface hover:text-text"
      )}
      role="menuitem"
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
NavItem.displayName = "NavItem";
