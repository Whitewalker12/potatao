import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface RingLoopStep {
  icon: LucideIcon;
  label: string;
}

interface RingLoopProps {
  steps: RingLoopStep[];
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function RingLoop({ steps, className, size = "md" }: RingLoopProps) {
  const sizeClasses = {
    sm: "w-48 h-48",
    md: "w-64 h-64",
    lg: "w-80 h-80",
  };

  const iconSizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  };

  return (
    <div className={cn("relative flex items-center justify-center", sizeClasses[size], className)}>
      {/* Outer ring */}
      <div className="absolute inset-0 rounded-full border border-gold-soft/30" />
      
      {/* Inner glow ring */}
      <div className="absolute inset-4 rounded-full border border-gold-soft/15" />
      
      {/* Center label */}
      <div className="absolute inset-8 rounded-full bg-card flex items-center justify-center border border-gold-soft/20">
        <span className="micro-label text-gold">Loop</span>
      </div>

      {/* Steps positioned around the ring */}
      {steps.map((step, index) => {
        const angle = (index * 360) / steps.length - 90;
        const radius = size === "sm" ? 80 : size === "md" ? 110 : 140;
        const x = Math.cos((angle * Math.PI) / 180) * radius;
        const y = Math.sin((angle * Math.PI) / 180) * radius;

        return (
          <div
            key={index}
            className="absolute flex flex-col items-center gap-1"
            style={{
              transform: `translate(${x}px, ${y}px)`,
            }}
          >
            <div
              className={cn(
                "rounded-full bg-card border border-gold-soft/30 flex items-center justify-center",
                iconSizeClasses[size]
              )}
            >
              <step.icon className="w-4 h-4 text-gold" />
            </div>
            <span className="text-[10px] text-muted-foreground whitespace-nowrap">{step.label}</span>
          </div>
        );
      })}

      {/* Connecting arrows */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 256 256"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="128"
          cy="128"
          r="100"
          stroke="url(#goldGradient)"
          strokeWidth="1"
          strokeDasharray="8 4"
          fill="none"
        />
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C8A44D" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#E7D08A" stopOpacity="0.2" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
