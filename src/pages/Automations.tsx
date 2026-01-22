import { AppLayout } from "@/components/layout/AppLayout";
import { LuxuryCard, LuxuryCardHeader, LuxuryCardContent } from "@/components/ui/LuxuryCard";
import { StatusChip } from "@/components/ui/StatusChip";
import { 
  FileText,
  Calendar,
  Star,
  ChefHat,
  Shield,
  ArrowUpCircle,
  ChevronRight,
  RefreshCw,
  Bell,
  Zap
} from "lucide-react";
import { automations } from "@/data/mockData";
import { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  FileText,
  Calendar,
  Star,
  ChefHat,
  Shield,
  ArrowUpCircle,
};

export default function Automations() {
  return (
    <AppLayout title="Automations" subtitle="Smart workflows for you">
      <div className="space-y-6">
        {/* Header Info */}
        <LuxuryCard hoverable={false} className="animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
              <Zap className="w-6 h-6 text-gold" />
            </div>
            <div>
              <h3 className="font-serif text-lg text-foreground">Intelligent Automation</h3>
              <p className="text-xs text-muted-foreground">
                Your campus workflows, running automatically
              </p>
            </div>
          </div>
        </LuxuryCard>

        {/* Automations Grid */}
        <div className="grid grid-cols-2 gap-4">
          {automations.map((automation, index) => {
            const Icon = iconMap[automation.icon] || FileText;
            return (
              <LuxuryCard 
                key={automation.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex flex-col items-center text-center">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-3 ${
                    automation.active ? "bg-gold/10" : "bg-secondary"
                  }`}>
                    <Icon className={`w-6 h-6 ${automation.active ? "text-gold" : "text-muted-foreground"}`} />
                  </div>
                  <h3 className="font-medium text-sm text-foreground mb-1">{automation.name}</h3>
                  <p className="text-[10px] text-muted-foreground line-clamp-2">{automation.description}</p>
                  <StatusChip 
                    variant={automation.active ? "quiet" : "default"} 
                    size="sm"
                    className="mt-3"
                  >
                    {automation.active ? "Active" : "Inactive"}
                  </StatusChip>
                </div>
              </LuxuryCard>
            );
          })}
        </div>

        {/* Sample Flow Detail */}
        <LuxuryCard>
          <LuxuryCardHeader>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gold" />
              <span className="font-medium text-foreground">Timetable Autopilot</span>
            </div>
            <StatusChip variant="quiet" size="sm">Active</StatusChip>
          </LuxuryCardHeader>
          <LuxuryCardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Automatically syncs schedule changes to your calendar and notifies you of any conflicts.
            </p>
            
            {/* Flow Diagram */}
            <div className="flex items-center justify-between py-4 px-2">
              <div className="flex flex-col items-center gap-1">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                  <RefreshCw className="w-4 h-4 text-gold" />
                </div>
                <span className="text-[9px] text-muted-foreground">Detect</span>
              </div>
              <div className="flex-1 h-px bg-gradient-to-r from-gold/50 to-gold/20 mx-2" />
              <div className="flex flex-col items-center gap-1">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                  <Bell className="w-4 h-4 text-gold" />
                </div>
                <span className="text-[9px] text-muted-foreground">Notify</span>
              </div>
              <div className="flex-1 h-px bg-gradient-to-r from-gold/50 to-gold/20 mx-2" />
              <div className="flex flex-col items-center gap-1">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-gold" />
                </div>
                <span className="text-[9px] text-muted-foreground">Update</span>
              </div>
            </div>

            <div className="gold-divider my-4" />

            <p className="micro-label">Last Triggered</p>
            <p className="text-xs text-muted-foreground mt-1">Today at 7:30 AM • Updated 2 classes</p>
          </LuxuryCardContent>
        </LuxuryCard>
      </div>
    </AppLayout>
  );
}
