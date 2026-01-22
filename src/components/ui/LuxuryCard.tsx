import { cn } from "@/lib/utils";
import { ReactNode, CSSProperties } from "react";

interface LuxuryCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
  elevated?: boolean;
  style?: CSSProperties;
}

export function LuxuryCard({ 
  children, 
  className, 
  onClick, 
  hoverable = true,
  elevated = false,
  style
}: LuxuryCardProps) {
  return (
    <div
      onClick={onClick}
      style={style}
      className={cn(
        "luxury-card",
        elevated && "bg-card-elevated",
        hoverable && onClick && "cursor-pointer",
        !hoverable && "hover:transform-none hover:shadow-card hover:border-gold-soft/20",
        className
      )}
    >
      {children}
    </div>
  );
}

interface LuxuryCardHeaderProps {
  children: ReactNode;
  className?: string;
}

export function LuxuryCardHeader({ children, className }: LuxuryCardHeaderProps) {
  return (
    <div className={cn("flex items-center justify-between mb-4", className)}>
      {children}
    </div>
  );
}

interface LuxuryCardTitleProps {
  children: ReactNode;
  className?: string;
}

export function LuxuryCardTitle({ children, className }: LuxuryCardTitleProps) {
  return (
    <h3 className={cn("font-serif text-lg text-foreground", className)}>
      {children}
    </h3>
  );
}

interface LuxuryCardContentProps {
  children: ReactNode;
  className?: string;
}

export function LuxuryCardContent({ children, className }: LuxuryCardContentProps) {
  return (
    <div className={cn("space-y-3", className)}>
      {children}
    </div>
  );
}
