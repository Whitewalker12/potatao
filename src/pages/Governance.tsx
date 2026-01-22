import { AppLayout } from "@/components/layout/AppLayout";
import { LuxuryCard, LuxuryCardHeader, LuxuryCardContent } from "@/components/ui/LuxuryCard";
import { 
  Shield,
  Users,
  Eye,
  Database,
  FileText,
  Check,
  Lock,
  UserCheck
} from "lucide-react";

export default function Governance() {
  const roles = [
    { role: "Admin", permissions: ["Full Access", "Audit Logs", "System Config"] },
    { role: "Faculty", permissions: ["View Students", "Post Resources", "Grade Access"] },
    { role: "Student Bodies", permissions: ["Event Posting", "Announce", "Limited Admin"] },
    { role: "Students", permissions: ["Personal Data", "Services", "Academics"] },
  ];

  const privacyPrinciples = [
    { icon: Database, title: "Aggregated Only", description: "Individual data is never exposed in reports" },
    { icon: UserCheck, title: "Opt-in Required", description: "Location and sensitive features require consent" },
    { icon: Lock, title: "Data Minimization", description: "Only essential data is collected and stored" },
    { icon: FileText, title: "Audit Logs", description: "All approvals and moderation actions are logged" },
  ];

  return (
    <AppLayout title="Governance" subtitle="Privacy & permissions">
      <div className="space-y-6">
        {/* Privacy Pledge */}
        <LuxuryCard hoverable={false} className="animate-fade-in border-gold/20">
          <LuxuryCardHeader>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-gold" />
              <span className="font-serif text-lg text-foreground">Privacy Pledge</span>
            </div>
          </LuxuryCardHeader>
          <LuxuryCardContent>
            <p className="text-sm text-muted-foreground mb-4">
              CampusOS is built with privacy as a core principle. Your data belongs to you.
            </p>
            <div className="space-y-4">
              {privacyPrinciples.map((principle, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <principle.icon className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <p className="font-medium text-sm text-foreground">{principle.title}</p>
                    <p className="text-xs text-muted-foreground">{principle.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </LuxuryCardContent>
        </LuxuryCard>

        {/* SOS Privacy Note */}
        <LuxuryCard hoverable={false} className="border-destructive/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
              <Eye className="w-5 h-5 text-destructive" />
            </div>
            <div>
              <p className="font-medium text-sm text-foreground">SOS Privacy</p>
              <p className="text-xs text-muted-foreground">
                Location sharing is explicit opt-in. Your safety, your choice.
              </p>
            </div>
          </div>
        </LuxuryCard>

        {/* Role Permissions Matrix */}
        <div>
          <h2 className="font-serif text-lg text-foreground mb-3">Role Permissions</h2>
          <LuxuryCard hoverable={false}>
            <div className="space-y-4">
              {roles.map((role, index) => (
                <div key={index}>
                  <div className="flex items-center gap-3 mb-2">
                    <Users className="w-4 h-4 text-gold" />
                    <span className="font-medium text-sm text-foreground">{role.role}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 ml-7">
                    {role.permissions.map((perm, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 px-2 py-1 bg-secondary rounded-md text-[10px] text-muted-foreground"
                      >
                        <Check className="w-2.5 h-2.5 text-success" />
                        {perm}
                      </span>
                    ))}
                  </div>
                  {index < roles.length - 1 && <div className="gold-divider mt-4" />}
                </div>
              ))}
            </div>
          </LuxuryCard>
        </div>

        {/* Data Practices */}
        <LuxuryCard hoverable={false}>
          <LuxuryCardHeader>
            <span className="micro-label">Data Practices</span>
          </LuxuryCardHeader>
          <LuxuryCardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-success mt-0.5" />
                <span>No third-party data sharing without explicit consent</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-success mt-0.5" />
                <span>Crowd data is anonymized before display</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-success mt-0.5" />
                <span>All API calls are encrypted and logged</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-success mt-0.5" />
                <span>Students can request data deletion</span>
              </li>
            </ul>
          </LuxuryCardContent>
        </LuxuryCard>
      </div>
    </AppLayout>
  );
}
