import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type ChipVariant = "gold" | "quiet" | "moderate" | "busy" | "default" | "success" | "warning";

interface ChipProps {
  children: ReactNode;
  variant?: ChipVariant;
  className?: string;
  size?: "sm" | "md";
}

const variantStyles: Record<ChipVariant, string> = {
  gold: "chip-gold",
  quiet: "chip-quiet",
  moderate: "chip-moderate",
  busy: "chip-busy",
  default: "bg-secondary text-secondary-foreground",
  success: "bg-success/15 text-success",
  warning: "bg-warning/15 text-warning",
};

export function StatusChip({ children, variant = "default", className, size = "md" }: ChipProps) {
  return (
    <span
      className={cn(
        "chip",
        variantStyles[variant],
        size === "sm" && "px-2 py-0.5 text-[10px]",
        className
      )}
    >
      {children}
    </span>
  );
}
