import { AppLayout } from "@/components/layout/AppLayout";
import { CompanyCard } from "@/components/ui/CompanyCard";
import { LuxuryCard, LuxuryCardHeader } from "@/components/ui/LuxuryCard";
import { StatusChip } from "@/components/ui/StatusChip";
import { Switch } from "@/components/ui/switch";
import { 
  Shield,
  Bell,
  FileCheck,
  Filter
} from "lucide-react";
import { placements } from "@/data/mockData";
import { useState } from "react";

export default function Placements() {
  const [deadlineGuardian, setDeadlineGuardian] = useState(true);
  const [filterEligible, setFilterEligible] = useState(false);

  const displayedPlacements = filterEligible 
    ? placements.filter(p => p.isEligible)
    : placements;

  return (
    <AppLayout title="Placements" subtitle="Your career opportunities">
      <div className="space-y-6">
        {/* Deadline Guardian Toggle */}
        <LuxuryCard hoverable={false} className="animate-fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-gold" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">Deadline Guardian</h3>
                <p className="text-xs text-muted-foreground">Smart reminders for applications</p>
              </div>
            </div>
            <Switch 
              checked={deadlineGuardian}
              onCheckedChange={setDeadlineGuardian}
            />
          </div>
        </LuxuryCard>

        {/* Filter */}
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-lg text-foreground">Opportunities</h2>
          <button
            onClick={() => setFilterEligible(!filterEligible)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs transition-all ${
              filterEligible 
                ? "bg-gold/10 text-gold border border-gold/30"
                : "bg-secondary text-muted-foreground"
            }`}
          >
            <Filter className="w-3 h-3" />
            Eligible Only
          </button>
        </div>

        {/* Company Cards */}
        <div className="space-y-4">
          {displayedPlacements.map((placement, index) => (
            <CompanyCard
              key={placement.id}
              company={placement.company}
              role={placement.role}
              location={placement.location}
              package={placement.package}
              deadline={placement.deadline}
              isEligible={placement.isEligible}
              checklist={placement.checklist}
              status={placement.status as "not_started" | "in_progress" | "completed"}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}
            />
          ))}
        </div>

        {/* Document Checklist Link */}
        <LuxuryCard onClick={() => {}}>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
              <FileCheck className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-foreground">Document Checklist</h3>
              <p className="text-xs text-muted-foreground">Prepare all required documents</p>
            </div>
            <StatusChip variant="moderate" size="sm">4 pending</StatusChip>
          </div>
        </LuxuryCard>
      </div>
    </AppLayout>
  );
}
