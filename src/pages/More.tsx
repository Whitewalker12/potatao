import { AppLayout } from "@/components/layout/AppLayout";
import { LuxuryCard, LuxuryCardHeader, LuxuryCardContent } from "@/components/ui/LuxuryCard";
import { 
  Briefcase,
  Zap,
  Shield,
  Settings,
  ChevronRight,
  FileText,
  Bell,
  User,
  Lock,
  HelpCircle
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function More() {
  const navigate = useNavigate();

  const menuItems = [
    {
      id: "placements",
      title: "Placements & Internships",
      description: "Track opportunities and deadlines",
      icon: Briefcase,
      path: "/more/placements",
      highlight: true,
    },
    {
      id: "automations",
      title: "Automations",
      description: "Smart workflows working for you",
      icon: Zap,
      path: "/more/automations",
    },
    {
      id: "governance",
      title: "Governance & Privacy",
      description: "Data handling and permissions",
      icon: Shield,
      path: "/more/governance",
    },
    {
      id: "leave",
      title: "Leave & Outpass",
      description: "Request and track permissions",
      icon: FileText,
      path: "/services/leave",
    },
  ];

  const settingsItems = [
    { id: "profile", title: "Profile", icon: User },
    { id: "notifications", title: "Notifications", icon: Bell },
    { id: "security", title: "Security", icon: Lock },
    { id: "help", title: "Help & Support", icon: HelpCircle },
  ];

  return (
    <AppLayout title="More" subtitle="Settings & features" showSOS={false}>
      <div className="space-y-6">
        {/* Main Menu Items */}
        <div className="space-y-3">
          {menuItems.map((item, index) => (
            <LuxuryCard 
              key={item.id}
              onClick={() => navigate(item.path)}
              className={`animate-fade-in ${item.highlight ? "border-gold/30" : ""}`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  item.highlight ? "bg-gold/10" : "bg-secondary"
                }`}>
                  <item.icon className={`w-5 h-5 ${item.highlight ? "text-gold" : "text-muted-foreground"}`} />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-foreground">{item.title}</h3>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </div>
            </LuxuryCard>
          ))}
        </div>

        <div className="gold-divider" />

        {/* Settings Section */}
        <div>
          <h2 className="font-serif text-lg text-foreground mb-3">Settings</h2>
          <LuxuryCard hoverable={false}>
            <div className="space-y-1">
              {settingsItems.map((item, index) => (
                <button
                  key={item.id}
                  className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-secondary transition-colors"
                >
                  <item.icon className="w-5 h-5 text-muted-foreground" />
                  <span className="flex-1 text-left text-sm text-foreground">{item.title}</span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </button>
              ))}
            </div>
          </LuxuryCard>
        </div>

        {/* App Info */}
        <div className="text-center py-6">
          <p className="font-serif text-lg text-gold">CampusOS</p>
          <p className="text-xs text-muted-foreground mt-1">Version 1.0.0</p>
        </div>
      </div>
    </AppLayout>
  );
}
