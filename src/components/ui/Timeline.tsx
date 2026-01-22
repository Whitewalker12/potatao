import { cn } from "@/lib/utils";
import { Check, Circle } from "lucide-react";

interface TimelineStep {
  label: string;
  status: "completed" | "current" | "pending";
  timestamp?: string;
}

interface TimelineProps {
  steps: TimelineStep[];
  className?: string;
  orientation?: "horizontal" | "vertical";
}

export function Timeline({ steps, className, orientation = "vertical" }: TimelineProps) {
  if (orientation === "horizontal") {
    return (
      <div className={cn("flex items-center justify-between", className)}>
        {steps.map((step, index) => (
          <div key={index} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center transition-all",
                  step.status === "completed" && "bg-success text-success-foreground",
                  step.status === "current" && "bg-gold text-primary-foreground animate-glow-pulse",
                  step.status === "pending" && "bg-secondary text-muted-foreground"
                )}
              >
                {step.status === "completed" ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Circle className="w-3 h-3 fill-current" />
                )}
              </div>
              <span className="mt-2 text-[11px] font-medium text-muted-foreground whitespace-nowrap">
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={cn(
                  "flex-1 h-0.5 mx-2",
                  step.status === "completed" ? "bg-success" : "bg-gold-soft/20"
                )}
              />
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={cn("space-y-0", className)}>
      {steps.map((step, index) => (
        <div key={index} className="flex gap-4">
          <div className="flex flex-col items-center">
            <div
              className={cn(
                "w-3 h-3 rounded-full transition-all",
                step.status === "completed" && "bg-success",
                step.status === "current" && "timeline-dot",
                step.status === "pending" && "bg-muted border border-gold-soft/30"
              )}
            />
            {index < steps.length - 1 && (
              <div
                className={cn(
                  "w-0.5 flex-1 min-h-[40px]",
                  step.status === "completed" ? "bg-success/50" : "timeline-line"
                )}
              />
            )}
          </div>
          <div className="flex-1 pb-6">
            <p
              className={cn(
                "text-sm font-medium",
                step.status === "current" ? "text-gold" : "text-foreground"
              )}
            >
              {step.label}
            </p>
            {step.timestamp && (
              <p className="text-xs text-muted-foreground mt-0.5">{step.timestamp}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
