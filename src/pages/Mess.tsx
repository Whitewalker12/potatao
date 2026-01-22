import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { LuxuryCard, LuxuryCardHeader, LuxuryCardContent } from "@/components/ui/LuxuryCard";
import { StatusChip } from "@/components/ui/StatusChip";
import { RingLoop } from "@/components/ui/RingLoop";
import { Button } from "@/components/ui/button";
import { 
  UtensilsCrossed,
  Clock,
  Users,
  QrCode,
  Star,
  MessageSquare,
  TrendingUp,
  ChevronRight,
  Calendar,
  Plus,
  ChefHat,
  ClipboardCheck,
  BarChart3,
  RefreshCw
} from "lucide-react";
import { messMenu, crowdHistory, preorders } from "@/data/mockData";

export default function Mess() {
  const [activeTab, setActiveTab] = useState<"menu" | "preorder" | "feedback">("menu");
  const currentPreorder = preorders[0];

  const tabs = [
    { id: "menu", label: "Menu", icon: UtensilsCrossed },
    { id: "preorder", label: "Pre-order", icon: QrCode },
    { id: "feedback", label: "Feedback", icon: MessageSquare },
  ];

  const pickupWindows = [
    "19:30 - 19:45",
    "19:45 - 20:00",
    "20:00 - 20:15",
    "20:15 - 20:30",
  ];

  return (
    <AppLayout title="Mess" subtitle="Your dining experience">
      <div className="space-y-6">
        {/* Crowd Index Card */}
        <LuxuryCard hoverable={false} className="animate-fade-in">
          <LuxuryCardHeader>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-gold" />
              <span className="micro-label">Crowd Index</span>
            </div>
            <StatusChip 
              variant={messMenu.crowdIndex.status === "quiet" ? "quiet" : messMenu.crowdIndex.status === "moderate" ? "moderate" : "busy"}
            >
              {messMenu.crowdIndex.status.charAt(0).toUpperCase() + messMenu.crowdIndex.status.slice(1)}
            </StatusChip>
          </LuxuryCardHeader>
          <LuxuryCardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-serif text-foreground">{messMenu.crowdIndex.count}</p>
                <p className="text-xs text-muted-foreground">of {messMenu.crowdIndex.capacity} capacity</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Best time</p>
                <p className="text-sm text-gold font-medium">{messMenu.crowdIndex.bestTime}</p>
              </div>
            </div>

            {/* Mini crowd history */}
            <div className="flex items-end gap-1 mt-4 h-12">
              {crowdHistory.map((item, index) => (
                <div key={index} className="flex-1 flex flex-col items-center gap-1">
                  <div 
                    className={`w-full rounded-t transition-all ${
                      item.status === "quiet" ? "bg-success/30" : 
                      item.status === "moderate" ? "bg-warning/30" : "bg-destructive/30"
                    }`}
                    style={{ height: `${(item.count / 250) * 100}%` }}
                  />
                  <span className="text-[8px] text-muted-foreground">{item.time.split(":")[0]}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-gold-soft/10">
              <p className="micro-label mb-2">Privacy Note</p>
              <p className="text-[10px] text-muted-foreground">
                MVP: QR check-in/out • V2: Aggregated presence estimate (no identities)
              </p>
            </div>
          </LuxuryCardContent>
        </LuxuryCard>

        {/* Tab Navigation */}
        <div className="flex gap-2 p-1 bg-secondary rounded-xl">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "menu" && (
          <div className="space-y-4 animate-fade-in">
            {/* Today's Menu */}
            {Object.entries(messMenu.today).map(([meal, data]) => (
              <LuxuryCard key={meal}>
                <LuxuryCardHeader>
                  <div>
                    <h3 className="font-serif text-lg text-foreground capitalize">{meal}</h3>
                    <p className="text-xs text-muted-foreground">{data.time}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </LuxuryCardHeader>
                <LuxuryCardContent>
                  <div className="flex flex-wrap gap-2">
                    {data.items.map((item, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1.5 bg-secondary rounded-full text-xs text-muted-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </LuxuryCardContent>
              </LuxuryCard>
            ))}

            {/* Week Menu Link */}
            <button className="w-full flex items-center justify-center gap-2 py-3 text-sm text-gold hover:text-gold-soft transition-colors">
              <Calendar className="w-4 h-4" />
              View Weekly Menu
            </button>
          </div>
        )}

        {activeTab === "preorder" && (
          <div className="space-y-4 animate-fade-in">
            {currentPreorder ? (
              <>
                {/* Active Token */}
                <LuxuryCard hoverable={false} className="text-center">
                  <p className="micro-label mb-4">Your Token</p>
                  <div className="w-48 h-48 mx-auto bg-foreground rounded-2xl flex items-center justify-center mb-4">
                    <QrCode className="w-32 h-32 text-background" />
                  </div>
                  <p className="font-serif text-2xl text-gold mb-2">{currentPreorder.token}</p>
                  <p className="text-sm text-muted-foreground">
                    {currentPreorder.meal.charAt(0).toUpperCase() + currentPreorder.meal.slice(1)} • {currentPreorder.window}
                  </p>
                  {currentPreorder.addOns.length > 0 && (
                    <div className="flex justify-center gap-2 mt-3">
                      {currentPreorder.addOns.map((addon, index) => (
                        <StatusChip key={index} variant="gold" size="sm">
                          {addon}
                        </StatusChip>
                      ))}
                    </div>
                  )}
                </LuxuryCard>
              </>
            ) : (
              <>
                {/* New Pre-order */}
                <LuxuryCard>
                  <LuxuryCardHeader>
                    <h3 className="font-serif text-lg text-foreground">Reserve Your Meal</h3>
                  </LuxuryCardHeader>
                  <LuxuryCardContent>
                    <p className="micro-label mb-3">Select Pickup Window</p>
                    <div className="grid grid-cols-2 gap-2">
                      {pickupWindows.map((window) => (
                        <button
                          key={window}
                          className="p-3 rounded-xl border border-gold-soft/20 text-sm text-muted-foreground hover:border-gold/50 hover:text-foreground transition-all"
                        >
                          {window}
                        </button>
                      ))}
                    </div>

                    <div className="gold-divider my-4" />

                    <p className="micro-label mb-3">Add-ons</p>
                    <div className="flex flex-wrap gap-2">
                      {["Extra Roti", "Sweet", "Extra Rice", "Salad"].map((addon) => (
                        <button
                          key={addon}
                          className="px-3 py-1.5 rounded-full border border-gold-soft/20 text-xs text-muted-foreground hover:border-gold/50 hover:text-foreground transition-all"
                        >
                          <Plus className="w-3 h-3 inline mr-1" />
                          {addon}
                        </button>
                      ))}
                    </div>

                    <Button className="w-full mt-6 bg-gold text-primary-foreground hover:bg-gold/90">
                      Reserve Portion
                    </Button>
                  </LuxuryCardContent>
                </LuxuryCard>
              </>
            )}
          </div>
        )}

        {activeTab === "feedback" && (
          <div className="space-y-4 animate-fade-in">
            {/* Quality Score */}
            <LuxuryCard hoverable={false}>
              <LuxuryCardHeader>
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-gold" />
                  <span className="micro-label">Quality Score</span>
                </div>
              </LuxuryCardHeader>
              <LuxuryCardContent>
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="font-serif text-4xl text-gold">4.2</p>
                    <div className="flex gap-0.5 mt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star} 
                          className={`w-3 h-3 ${star <= 4 ? "text-gold fill-gold" : "text-muted-foreground"}`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Based on 247 reviews this week</p>
                    <p className="text-xs text-success mt-1">↑ 0.3 from last week</p>
                  </div>
                </div>
              </LuxuryCardContent>
            </LuxuryCard>

            {/* Report Issue */}
            <LuxuryCard>
              <LuxuryCardHeader>
                <h3 className="font-serif text-lg text-foreground">Report Issue</h3>
              </LuxuryCardHeader>
              <LuxuryCardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {["Quality", "Portion", "Hygiene", "Delay", "Other"].map((tag) => (
                    <button
                      key={tag}
                      className="px-3 py-1.5 rounded-full border border-gold-soft/20 text-xs text-muted-foreground hover:border-gold/50 hover:text-foreground transition-all"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
                <Button variant="outline" className="w-full border-gold/30 text-gold hover:bg-gold/10">
                  Create Feedback Ticket
                </Button>
              </LuxuryCardContent>
            </LuxuryCard>

            {/* Accountability Loop */}
            <LuxuryCard hoverable={false}>
              <LuxuryCardHeader>
                <span className="micro-label">Accountability Loop</span>
              </LuxuryCardHeader>
              <div className="flex justify-center py-4">
                <RingLoop 
                  size="sm"
                  steps={[
                    { icon: UtensilsCrossed, label: "Menu" },
                    { icon: ChefHat, label: "Experience" },
                    { icon: MessageSquare, label: "Feedback" },
                    { icon: ClipboardCheck, label: "Action" },
                    { icon: TrendingUp, label: "Improve" },
                  ]}
                />
              </div>
            </LuxuryCard>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
