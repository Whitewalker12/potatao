import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { LuxuryCard } from "@/components/ui/LuxuryCard";
import { Phone, Bell, Users, MapPin, CheckCircle2, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

interface SOSModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type SOSStep = "actions" | "location" | "confirm";

export function SOSModal({ open, onOpenChange }: SOSModalProps) {
  const [step, setStep] = useState<SOSStep>("actions");
  const [selectedActions, setSelectedActions] = useState<string[]>([]);
  const [locationShared, setLocationShared] = useState(false);
  const [selectedLandmark, setSelectedLandmark] = useState("");

  const actions = [
    { id: "security", label: "Call Security", icon: Phone, description: "Direct line to campus security" },
    { id: "warden", label: "Alert Warden", icon: Bell, description: "Notify your hostel warden" },
    { id: "contacts", label: "Notify Trusted Contacts", icon: Users, description: "Alert your emergency contacts" },
  ];

  const landmarks = [
    "Main Gate",
    "Library Building",
    "Academic Block A",
    "Hostel Area",
    "Sports Complex",
    "Cafeteria",
  ];

  const toggleAction = (id: string) => {
    setSelectedActions((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const handleConfirm = () => {
    // Create incident ticket (UI only)
    onOpenChange(false);
    // Reset state
    setStep("actions");
    setSelectedActions([]);
    setLocationShared(false);
    setSelectedLandmark("");
  };

  const renderStep = () => {
    switch (step) {
      case "actions":
        return (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground text-center mb-6">
              Select the actions you need
            </p>
            <div className="space-y-3">
              {actions.map((action) => (
                <button
                  key={action.id}
                  onClick={() => toggleAction(action.id)}
                  className={cn(
                    "w-full flex items-center gap-4 p-4 rounded-xl transition-all",
                    "border",
                    selectedActions.includes(action.id)
                      ? "bg-destructive/10 border-destructive/30"
                      : "bg-card border-gold-soft/20 hover:border-gold-soft/40"
                  )}
                >
                  <div
                    className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center",
                      selectedActions.includes(action.id)
                        ? "bg-destructive/20"
                        : "bg-secondary"
                    )}
                  >
                    <action.icon
                      className={cn(
                        "w-5 h-5",
                        selectedActions.includes(action.id)
                          ? "text-destructive"
                          : "text-muted-foreground"
                      )}
                    />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-medium text-foreground">{action.label}</p>
                    <p className="text-xs text-muted-foreground">{action.description}</p>
                  </div>
                  {selectedActions.includes(action.id) && (
                    <CheckCircle2 className="w-5 h-5 text-destructive" />
                  )}
                </button>
              ))}
            </div>
            <Button
              className="w-full mt-6 bg-destructive hover:bg-destructive/90"
              disabled={selectedActions.length === 0}
              onClick={() => setStep("location")}
            >
              Continue
            </Button>
          </div>
        );

      case "location":
        return (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground text-center mb-6">
              Share your location (optional)
            </p>
            
            <button
              onClick={() => {
                setLocationShared(!locationShared);
                setSelectedLandmark("");
              }}
              className={cn(
                "w-full flex items-center gap-4 p-4 rounded-xl transition-all border",
                locationShared
                  ? "bg-success/10 border-success/30"
                  : "bg-card border-gold-soft/20 hover:border-gold-soft/40"
              )}
            >
              <div
                className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center",
                  locationShared ? "bg-success/20" : "bg-secondary"
                )}
              >
                <MapPin className={cn("w-5 h-5", locationShared ? "text-success" : "text-muted-foreground")} />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium text-foreground">Share Live Location</p>
                <p className="text-xs text-muted-foreground">GPS coordinates will be shared</p>
              </div>
              {locationShared && <CheckCircle2 className="w-5 h-5 text-success" />}
            </button>

            <div className="gold-divider my-4" />
            
            <p className="micro-label text-center">Or choose a landmark</p>
            
            <div className="grid grid-cols-2 gap-2">
              {landmarks.map((landmark) => (
                <button
                  key={landmark}
                  onClick={() => {
                    setSelectedLandmark(landmark);
                    setLocationShared(false);
                  }}
                  className={cn(
                    "p-3 rounded-lg text-sm transition-all border",
                    selectedLandmark === landmark
                      ? "bg-gold/10 border-gold/30 text-gold"
                      : "bg-card border-gold-soft/20 text-muted-foreground hover:border-gold-soft/40"
                  )}
                >
                  {landmark}
                </button>
              ))}
            </div>

            <div className="flex gap-3 mt-6">
              <Button variant="outline" className="flex-1" onClick={() => setStep("actions")}>
                Back
              </Button>
              <Button
                className="flex-1 bg-destructive hover:bg-destructive/90"
                onClick={() => setStep("confirm")}
              >
                Continue
              </Button>
            </div>
          </div>
        );

      case "confirm":
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-destructive/20 flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-destructive" />
              </div>
              <h3 className="font-serif text-xl text-foreground mb-2">Confirm SOS Alert</h3>
              <p className="text-sm text-muted-foreground">
                This will create an incident ticket and notify the selected responders
              </p>
            </div>

            <LuxuryCard hoverable={false} className="bg-card-elevated">
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Actions</span>
                  <span className="text-foreground">
                    {selectedActions.map((a) => actions.find((x) => x.id === a)?.label).join(", ")}
                  </span>
                </div>
                <div className="gold-divider" />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Location</span>
                  <span className="text-foreground">
                    {locationShared ? "Live GPS" : selectedLandmark || "Not shared"}
                  </span>
                </div>
                <div className="gold-divider" />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Timestamp</span>
                  <span className="text-foreground">{new Date().toLocaleString()}</span>
                </div>
              </div>
            </LuxuryCard>

            <p className="text-xs text-center text-muted-foreground">
              An audit log will be created for this incident
            </p>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setStep("location")}>
                Back
              </Button>
              <Button
                className="flex-1 bg-destructive hover:bg-destructive/90"
                onClick={handleConfirm}
              >
                Send SOS Alert
              </Button>
            </div>
          </div>
        );
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-background border-gold-soft/20 max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl text-center text-foreground">
            Emergency SOS
          </DialogTitle>
          <p className="text-xs text-center text-muted-foreground mt-1">
            Discreet by design. Powerful when needed.
          </p>
        </DialogHeader>
        {renderStep()}
      </DialogContent>
    </Dialog>
  );
}
