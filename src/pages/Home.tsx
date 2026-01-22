import { AppLayout } from "@/components/layout/AppLayout";
import { LuxuryCard, LuxuryCardHeader, LuxuryCardTitle, LuxuryCardContent } from "@/components/ui/LuxuryCard";
import { StatusChip } from "@/components/ui/StatusChip";
import { 
  Clock, 
  BookOpen, 
  UtensilsCrossed, 
  Briefcase, 
  Ticket, 
  FileCheck,
  ChevronRight,
  MapPin,
  Calendar,
  GripVertical,
  Settings2
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { timetable, deadlines, messMenu, placements, tickets, leaveRequests } from "@/data/mockData";

export default function Home() {
  const navigate = useNavigate();
  
  const nextClass = timetable[0];
  const topDeadlines = deadlines.slice(0, 3);
  const activeTickets = tickets.filter(t => t.status !== "resolved");
  const currentLeave = leaveRequests[0];
  const nearestPlacement = placements[0];

  const getDeadlineCountdown = (dueDate: string) => {
    const days = Math.ceil((new Date(dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return days;
  };

  return (
    <AppLayout>
      <div className="space-y-4">
        {/* Customize hint */}
        <button className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors">
          <GripVertical className="w-3.5 h-3.5" />
          <span>Reorder / Pin / Hide cards</span>
          <Settings2 className="w-3.5 h-3.5" />
        </button>

        {/* Next Class Card */}
        <LuxuryCard onClick={() => navigate("/academics")} className="animate-fade-in">
          <LuxuryCardHeader>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gold" />
              <span className="micro-label">Next Class</span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </LuxuryCardHeader>
          <LuxuryCardContent>
            <h3 className="font-serif text-xl text-foreground">{nextClass.subject}</h3>
            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {nextClass.time} - {nextClass.endTime}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                {nextClass.room}
              </span>
            </div>
            <button className="mt-3 text-xs text-gold hover:text-gold-soft transition-colors">
              Join route →
            </button>
          </LuxuryCardContent>
        </LuxuryCard>

        {/* Top Deadlines */}
        <LuxuryCard onClick={() => navigate("/academics")} className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <LuxuryCardHeader>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gold" />
              <span className="micro-label">Top Deadlines</span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </LuxuryCardHeader>
          <LuxuryCardContent className="space-y-3">
            {topDeadlines.map((deadline) => {
              const days = getDeadlineCountdown(deadline.dueDate);
              return (
                <div key={deadline.id} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">{deadline.title}</p>
                    <p className="text-xs text-muted-foreground">{deadline.subject}</p>
                  </div>
                  <StatusChip variant={days <= 3 ? "busy" : days <= 7 ? "moderate" : "quiet"} size="sm">
                    {days}d
                  </StatusChip>
                </div>
              );
            })}
          </LuxuryCardContent>
        </LuxuryCard>

        {/* Mess Now */}
        <LuxuryCard onClick={() => navigate("/mess")} className="animate-fade-in" style={{ animationDelay: "0.15s" }}>
          <LuxuryCardHeader>
            <div className="flex items-center gap-2">
              <UtensilsCrossed className="w-4 h-4 text-gold" />
              <span className="micro-label">Mess Now</span>
            </div>
            <StatusChip 
              variant={messMenu.crowdIndex.status === "quiet" ? "quiet" : messMenu.crowdIndex.status === "moderate" ? "moderate" : "busy"}
            >
              {messMenu.crowdIndex.status.charAt(0).toUpperCase() + messMenu.crowdIndex.status.slice(1)}
            </StatusChip>
          </LuxuryCardHeader>
          <LuxuryCardContent>
            <p className="text-sm text-foreground">Lunch • {messMenu.today.lunch.time}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {messMenu.today.lunch.items.slice(0, 3).join(", ")}...
            </p>
            <p className="mt-3 text-xs text-gold">
              Best time: {messMenu.crowdIndex.bestTime}
            </p>
          </LuxuryCardContent>
        </LuxuryCard>

        {/* Placements Alert */}
        <LuxuryCard onClick={() => navigate("/more/placements")} className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <LuxuryCardHeader>
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-gold" />
              <span className="micro-label">Placements Alert</span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </LuxuryCardHeader>
          <LuxuryCardContent>
            <h3 className="font-serif text-lg text-foreground">{nearestPlacement.company}</h3>
            <p className="text-sm text-muted-foreground">{nearestPlacement.role}</p>
            <div className="flex items-center justify-between mt-3">
              <span className="text-xs text-muted-foreground">
                Deadline: {new Date(nearestPlacement.deadline).toLocaleDateString()}
              </span>
              <button className="text-xs text-gold hover:text-gold-soft transition-colors">
                View Card →
              </button>
            </div>
          </LuxuryCardContent>
        </LuxuryCard>

        {/* Active Tickets */}
        <LuxuryCard onClick={() => navigate("/services")} className="animate-fade-in" style={{ animationDelay: "0.25s" }}>
          <LuxuryCardHeader>
            <div className="flex items-center gap-2">
              <Ticket className="w-4 h-4 text-gold" />
              <span className="micro-label">Tickets</span>
            </div>
            <StatusChip variant="gold" size="sm">
              {activeTickets.length} Open
            </StatusChip>
          </LuxuryCardHeader>
          <LuxuryCardContent>
            {activeTickets.slice(0, 2).map((ticket) => (
              <div key={ticket.id} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">{ticket.title}</p>
                  <p className="text-xs text-muted-foreground">{ticket.type}</p>
                </div>
                <StatusChip 
                  variant={ticket.status === "open" ? "moderate" : "quiet"} 
                  size="sm"
                >
                  {ticket.status.replace("_", " ")}
                </StatusChip>
              </div>
            ))}
          </LuxuryCardContent>
        </LuxuryCard>

        {/* Leave/Outpass Status */}
        <LuxuryCard onClick={() => navigate("/services/leave")} className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <LuxuryCardHeader>
            <div className="flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-gold" />
              <span className="micro-label">Leave / Outpass</span>
            </div>
            <StatusChip variant={currentLeave.status === "approved" ? "success" : "moderate"} size="sm">
              {currentLeave.status}
            </StatusChip>
          </LuxuryCardHeader>
          <LuxuryCardContent>
            <p className="text-sm text-foreground capitalize">{currentLeave.type}: {currentLeave.reason}</p>
            <p className="text-xs text-muted-foreground mt-1">{currentLeave.fromDate}</p>
            {currentLeave.status === "approved" && (
              <button className="mt-3 text-xs text-gold hover:text-gold-soft transition-colors">
                Collect QR →
              </button>
            )}
          </LuxuryCardContent>
        </LuxuryCard>

        {/* Quick tagline */}
        <p className="text-center text-xs text-muted-foreground py-4">
          One screen. Zero confusion.
        </p>
      </div>
    </AppLayout>
  );
}
