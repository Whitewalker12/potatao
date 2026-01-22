import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { LuxuryCard, LuxuryCardHeader, LuxuryCardContent } from "@/components/ui/LuxuryCard";
import { StatusChip } from "@/components/ui/StatusChip";
import { Timeline } from "@/components/ui/Timeline";
import { Button } from "@/components/ui/button";
import { 
  Wrench,
  Wifi,
  Building,
  Plus,
  Camera,
  Clock,
  MapPin,
  Calendar,
  Bus,
  Search,
  ChevronRight,
  Shield,
  AlertTriangle
} from "lucide-react";
import { tickets, roomBookings, transportUpdates, lostAndFound } from "@/data/mockData";

export default function Services() {
  const [showNewTicket, setShowNewTicket] = useState(false);

  const ticketTypes = [
    { id: "maintenance", label: "Maintenance", icon: Wrench },
    { id: "it", label: "IT Support", icon: Wifi },
    { id: "admin", label: "Admin", icon: Building },
  ];

  const getTicketSteps = (status: string) => {
    const steps = ["Open", "Assigned", "In Progress", "Resolved", "Feedback"];
    const currentIndex = {
      "open": 0,
      "assigned": 1,
      "in_progress": 2,
      "resolved": 3,
      "feedback": 4,
    }[status] ?? 0;

    return steps.map((step, index) => ({
      label: step,
      status: index < currentIndex ? "completed" as const : 
              index === currentIndex ? "current" as const : "pending" as const,
    }));
  };

  return (
    <AppLayout title="Services" subtitle="Support & facilities">
      <div className="space-y-6">
        {/* SOS Note */}
        <LuxuryCard hoverable={false} className="animate-fade-in border-destructive/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
              <Shield className="w-5 h-5 text-destructive" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">Emergency Support</p>
              <p className="text-xs text-muted-foreground">
                SOS → Incident ticket + alert routing
              </p>
            </div>
          </div>
        </LuxuryCard>

        {/* New Ticket Button */}
        <Button 
          onClick={() => setShowNewTicket(!showNewTicket)}
          className="w-full bg-card border border-gold-soft/20 text-foreground hover:bg-card-elevated hover:border-gold/40"
        >
          <Plus className="w-4 h-4 mr-2" />
          Raise New Ticket
        </Button>

        {/* New Ticket Form */}
        {showNewTicket && (
          <LuxuryCard className="animate-scale-in">
            <LuxuryCardHeader>
              <h3 className="font-serif text-lg text-foreground">New Ticket</h3>
            </LuxuryCardHeader>
            <LuxuryCardContent>
              <p className="micro-label mb-3">Select Type</p>
              <div className="grid grid-cols-3 gap-2 mb-4">
                {ticketTypes.map((type) => (
                  <button
                    key={type.id}
                    className="flex flex-col items-center gap-2 p-4 rounded-xl border border-gold-soft/20 hover:border-gold/40 transition-all"
                  >
                    <type.icon className="w-5 h-5 text-gold" />
                    <span className="text-xs text-muted-foreground">{type.label}</span>
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Brief title..."
                  className="w-full bg-secondary border border-gold-soft/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/40"
                />
                <textarea
                  placeholder="Describe the issue..."
                  rows={3}
                  className="w-full bg-secondary border border-gold-soft/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/40 resize-none"
                />
                <button className="flex items-center gap-2 px-4 py-3 rounded-xl border border-dashed border-gold-soft/20 text-muted-foreground hover:border-gold/40 hover:text-foreground transition-all w-full justify-center">
                  <Camera className="w-4 h-4" />
                  <span className="text-sm">Add Photo</span>
                </button>
              </div>

              <Button className="w-full mt-4 bg-gold text-primary-foreground hover:bg-gold/90">
                Submit Ticket
              </Button>
            </LuxuryCardContent>
          </LuxuryCard>
        )}

        {/* Active Tickets */}
        <div>
          <h2 className="font-serif text-lg text-foreground mb-3">Your Tickets</h2>
          <div className="space-y-4">
            {tickets.map((ticket, index) => (
              <LuxuryCard key={ticket.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.05}s` }}>
                <LuxuryCardHeader>
                  <div>
                    <h3 className="font-medium text-foreground">{ticket.title}</h3>
                    <p className="text-xs text-muted-foreground">{ticket.type} • {ticket.location}</p>
                  </div>
                  <StatusChip 
                    variant={ticket.priority === "high" ? "busy" : ticket.priority === "medium" ? "moderate" : "quiet"}
                    size="sm"
                  >
                    {ticket.priority}
                  </StatusChip>
                </LuxuryCardHeader>
                
                <div className="gold-divider my-4" />
                
                {/* Timeline */}
                <Timeline steps={getTicketSteps(ticket.status)} orientation="horizontal" />

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gold-soft/10">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="w-3.5 h-3.5" />
                    <span>SLA: {ticket.sla}</span>
                  </div>
                  {ticket.assignedTo && (
                    <span className="text-xs text-gold">{ticket.assignedTo}</span>
                  )}
                </div>
              </LuxuryCard>
            ))}
          </div>
        </div>

        {/* Room Booking */}
        <LuxuryCard onClick={() => {}}>
          <LuxuryCardHeader>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gold" />
              <span className="micro-label">Room Booking</span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </LuxuryCardHeader>
          <LuxuryCardContent>
            {roomBookings.length > 0 ? (
              <div>
                <p className="text-sm text-foreground">{roomBookings[0].room}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {roomBookings[0].date} • {roomBookings[0].time}
                </p>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No upcoming bookings</p>
            )}
          </LuxuryCardContent>
        </LuxuryCard>

        {/* Transport */}
        <LuxuryCard>
          <LuxuryCardHeader>
            <div className="flex items-center gap-2">
              <Bus className="w-4 h-4 text-gold" />
              <span className="micro-label">Transport</span>
            </div>
          </LuxuryCardHeader>
          <LuxuryCardContent className="space-y-3">
            {transportUpdates.map((transport) => (
              <div key={transport.id} className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-foreground">{transport.route}</p>
                  <p className="text-xs text-muted-foreground">Next: {transport.nextDeparture}</p>
                </div>
                <StatusChip 
                  variant={transport.status === "on_time" ? "quiet" : "moderate"}
                  size="sm"
                >
                  {transport.status === "on_time" ? "On Time" : `${transport.delay} delay`}
                </StatusChip>
              </div>
            ))}
          </LuxuryCardContent>
        </LuxuryCard>

        {/* Lost & Found */}
        <LuxuryCard>
          <LuxuryCardHeader>
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-gold" />
              <span className="micro-label">Lost & Found</span>
            </div>
            <Button variant="ghost" size="sm" className="text-xs text-gold">
              <Plus className="w-3 h-3 mr-1" />
              Post
            </Button>
          </LuxuryCardHeader>
          <LuxuryCardContent>
            {lostAndFound.map((item) => (
              <div key={item.id} className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-foreground">{item.item}</p>
                  <p className="text-xs text-muted-foreground">{item.location} • {item.date}</p>
                </div>
                <StatusChip variant={item.type === "lost" ? "busy" : "quiet"} size="sm">
                  {item.type}
                </StatusChip>
              </div>
            ))}
          </LuxuryCardContent>
        </LuxuryCard>

        {/* Queue System */}
        <LuxuryCard>
          <LuxuryCardHeader>
            <span className="micro-label">Cafeteria Queue</span>
            <StatusChip variant="quiet" size="sm">Beta</StatusChip>
          </LuxuryCardHeader>
          <LuxuryCardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Your Token</p>
                <p className="font-serif text-2xl text-foreground">A-024</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Now Serving</p>
                <p className="font-serif text-2xl text-gold">A-019</p>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <input type="checkbox" id="notify" className="accent-gold" />
              <label htmlFor="notify" className="text-xs text-muted-foreground">
                Notify when 5 away
              </label>
            </div>
          </LuxuryCardContent>
        </LuxuryCard>
      </div>
    </AppLayout>
  );
}
