import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { LuxuryCard, LuxuryCardHeader, LuxuryCardContent } from "@/components/ui/LuxuryCard";
import { StatusChip } from "@/components/ui/StatusChip";
import { Timeline } from "@/components/ui/Timeline";
import { Button } from "@/components/ui/button";
import { 
  Calendar,
  MapPin,
  Phone,
  FileText,
  QrCode,
  AlertTriangle,
  Clock,
  ChevronRight,
  Check
} from "lucide-react";
import { leaveRequests } from "@/data/mockData";

export default function LeaveOutpass() {
  const [showForm, setShowForm] = useState(false);
  const currentRequest = leaveRequests[0];

  const getApprovalSteps = () => {
    const steps = [
      { label: "Student", status: "completed" as const, timestamp: "Jan 22, 10:30 AM" },
      { label: "Warden", status: currentRequest.status === "approved" ? "completed" as const : "current" as const, timestamp: currentRequest.status === "approved" ? "Jan 22, 2:30 PM" : undefined },
      { label: "Gate", status: "pending" as const },
    ];
    return steps;
  };

  return (
    <AppLayout title="Leave & Outpass" subtitle="Request permissions">
      <div className="space-y-6">
        {/* Active Request */}
        {currentRequest && (
          <LuxuryCard hoverable={false} className="animate-fade-in">
            <LuxuryCardHeader>
              <div>
                <h3 className="font-serif text-lg text-foreground capitalize">{currentRequest.type}</h3>
                <p className="text-xs text-muted-foreground">{currentRequest.reason}</p>
              </div>
              <StatusChip variant={currentRequest.status === "approved" ? "success" : "moderate"}>
                {currentRequest.status}
              </StatusChip>
            </LuxuryCardHeader>
            
            <div className="gold-divider my-4" />

            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{currentRequest.fromDate}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{currentRequest.destination}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{currentRequest.emergencyContact}</span>
              </div>
            </div>

            <div className="gold-divider my-4" />

            <p className="micro-label mb-3">Approval Status</p>
            <Timeline steps={getApprovalSteps()} />

            {currentRequest.status === "approved" && currentRequest.qrCode && (
              <>
                <div className="gold-divider my-4" />
                <Button 
                  className="w-full bg-gold text-primary-foreground hover:bg-gold/90"
                  onClick={() => {}}
                >
                  <QrCode className="w-4 h-4 mr-2" />
                  View Gate Pass QR
                </Button>
              </>
            )}
          </LuxuryCard>
        )}

        {/* Automation Warnings */}
        <LuxuryCard hoverable={false} className="border-warning/20">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-5 h-5 text-warning" />
            </div>
            <div>
              <p className="font-medium text-sm text-foreground">Smart Checks</p>
              <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Check className="w-3 h-3 text-success" />
                  Overlap warning: Class/Test conflict detection
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-3 h-3 text-gold" />
                  Return reminder banner
                </li>
                <li className="flex items-center gap-2">
                  <FileText className="w-3 h-3 text-muted-foreground" />
                  Auto-excuse note generator (governed)
                </li>
              </ul>
            </div>
          </div>
        </LuxuryCard>

        {/* New Request Button */}
        <Button 
          onClick={() => setShowForm(!showForm)}
          className="w-full bg-card border border-gold-soft/20 text-foreground hover:bg-card-elevated hover:border-gold/40"
        >
          <FileText className="w-4 h-4 mr-2" />
          New Request
        </Button>

        {/* Request Form */}
        {showForm && (
          <LuxuryCard className="animate-scale-in">
            <LuxuryCardHeader>
              <h3 className="font-serif text-lg text-foreground">New Leave Request</h3>
            </LuxuryCardHeader>
            <LuxuryCardContent>
              <div className="space-y-4">
                {/* Type Selection */}
                <div>
                  <p className="micro-label mb-2">Type</p>
                  <div className="flex gap-2">
                    {["Leave", "Outpass"].map((type) => (
                      <button
                        key={type}
                        className="flex-1 py-2 rounded-xl border border-gold-soft/20 text-sm text-muted-foreground hover:border-gold/40 hover:text-foreground transition-all"
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Date Fields */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="micro-label mb-2">From</p>
                    <input
                      type="date"
                      className="w-full bg-secondary border border-gold-soft/10 rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-gold/40"
                    />
                  </div>
                  <div>
                    <p className="micro-label mb-2">To</p>
                    <input
                      type="date"
                      className="w-full bg-secondary border border-gold-soft/10 rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-gold/40"
                    />
                  </div>
                </div>

                {/* Reason */}
                <div>
                  <p className="micro-label mb-2">Reason</p>
                  <textarea
                    placeholder="Brief reason for request..."
                    rows={2}
                    className="w-full bg-secondary border border-gold-soft/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/40 resize-none"
                  />
                </div>

                {/* Destination */}
                <div>
                  <p className="micro-label mb-2">Destination</p>
                  <input
                    type="text"
                    placeholder="Where are you going?"
                    className="w-full bg-secondary border border-gold-soft/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/40"
                  />
                </div>

                {/* Emergency Contact */}
                <div>
                  <p className="micro-label mb-2">Emergency Contact</p>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="w-full bg-secondary border border-gold-soft/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/40"
                  />
                </div>

                <Button className="w-full bg-gold text-primary-foreground hover:bg-gold/90">
                  Submit Request
                </Button>
              </div>
            </LuxuryCardContent>
          </LuxuryCard>
        )}

        {/* QR Pass Preview (if approved) */}
        {currentRequest.status === "approved" && (
          <LuxuryCard hoverable={false} className="text-center">
            <p className="micro-label mb-4">Gate Pass</p>
            <div className="w-48 h-48 mx-auto bg-foreground rounded-2xl flex items-center justify-center mb-4">
              <QrCode className="w-32 h-32 text-background" />
            </div>
            <p className="font-serif text-xl text-gold">{currentRequest.qrCode}</p>
            <p className="text-xs text-muted-foreground mt-2">
              Show this at the gate for verification
            </p>
          </LuxuryCard>
        )}
      </div>
    </AppLayout>
  );
}
