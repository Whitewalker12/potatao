import { LuxuryCard } from "./LuxuryCard";
import { StatusBadge } from "./StatusBadge";
import { StatusChip } from "./StatusChip";
import { Button } from "./button";
import { MapPin, Calendar, CheckCircle2, Circle } from "lucide-react";
import { cn } from "@/lib/utils";
import { CSSProperties } from "react";

interface ChecklistItem {
  item: string;
  completed: boolean;
}

interface CompanyCardProps {
  company: string;
  role: string;
  location: string;
  package: string;
  deadline: string;
  isEligible: boolean;
  checklist: ChecklistItem[];
  status: "not_started" | "in_progress" | "completed";
  onApply?: () => void;
  className?: string;
  style?: CSSProperties;
}

export function CompanyCard({
  company,
  role,
  location,
  package: pkg,
  deadline,
  isEligible,
  checklist,
  status,
  onApply,
  className,
  style,
}: CompanyCardProps) {
  const completedCount = checklist.filter((item) => item.completed).length;
  const progress = (completedCount / checklist.length) * 100;
  
  const daysUntilDeadline = Math.ceil(
    (new Date(deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <LuxuryCard className={cn("animate-fade-in", className)} style={style}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-serif text-xl text-foreground">{company}</h3>
          <p className="text-sm text-muted-foreground mt-1">{role}</p>
        </div>
        <StatusBadge variant={isEligible ? "eligible" : "ineligible"} showIcon>
          {isEligible ? "Eligible" : "Not Eligible"}
        </StatusBadge>
      </div>

      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
        <span className="flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5" />
          {location}
        </span>
        <span className="text-gold font-medium">{pkg}</span>
      </div>

      <div className="gold-divider my-4" />

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Deadline</span>
        </div>
        <StatusChip variant={daysUntilDeadline <= 3 ? "busy" : daysUntilDeadline <= 7 ? "moderate" : "quiet"}>
          {daysUntilDeadline} days left
        </StatusChip>
      </div>

      {/* Progress bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="micro-label">Checklist Progress</span>
          <span className="text-xs text-gold">{completedCount}/{checklist.length}</span>
        </div>
        <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-gold to-gold-soft rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Checklist preview */}
      <div className="space-y-2 mb-4">
        {checklist.slice(0, 3).map((item, index) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            {item.completed ? (
              <CheckCircle2 className="w-4 h-4 text-success" />
            ) : (
              <Circle className="w-4 h-4 text-muted-foreground" />
            )}
            <span className={cn(item.completed ? "text-muted-foreground line-through" : "text-foreground")}>
              {item.item}
            </span>
          </div>
        ))}
        {checklist.length > 3 && (
          <p className="text-xs text-muted-foreground">+{checklist.length - 3} more items</p>
        )}
      </div>

      <Button
        variant="outline"
        className="w-full border-gold/30 text-gold hover:bg-gold/10 hover:border-gold/50"
        onClick={onApply}
        disabled={!isEligible}
      >
        {status === "in_progress" ? "Continue Application" : "Apply Now"}
      </Button>
    </LuxuryCard>
  );
}
