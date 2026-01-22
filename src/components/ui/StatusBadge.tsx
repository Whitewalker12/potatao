import { cn } from "@/lib/utils";
import { ReactNode } from "react";
import { Check, Clock, AlertCircle } from "lucide-react";

type BadgeVariant = "eligible" | "ineligible" | "pending" | "deadline" | "completed" | "default";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
  showIcon?: boolean;
}

const variantStyles: Record<BadgeVariant, { bg: string; text: string; icon?: typeof Check }> = {
  eligible: { bg: "bg-success/15", text: "text-success", icon: Check },
  ineligible: { bg: "bg-destructive/15", text: "text-destructive", icon: AlertCircle },
  pending: { bg: "bg-warning/15", text: "text-warning", icon: Clock },
  deadline: { bg: "bg-destructive/15", text: "text-destructive", icon: Clock },
  completed: { bg: "bg-success/15", text: "text-success", icon: Check },
  default: { bg: "bg-secondary", text: "text-secondary-foreground" },
};

export function StatusBadge({ children, variant = "default", className, showIcon = false }: BadgeProps) {
  const style = variantStyles[variant];
  const Icon = style.icon;
  
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium uppercase tracking-wider",
        style.bg,
        style.text,
        className
      )}
    >
      {showIcon && Icon && <Icon className="w-3 h-3" />}
      {children}
    </span>
  );
}
