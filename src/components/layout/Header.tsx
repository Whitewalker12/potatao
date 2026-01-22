import { useState } from "react";
import { Shield } from "lucide-react";
import { SOSModal } from "@/components/SOSModal";

interface HeaderProps {
  title?: string;
  subtitle?: string;
  showSOS?: boolean;
}

export function Header({ title, subtitle, showSOS = true }: HeaderProps) {
  const [sosOpen, setSosOpen] = useState(false);
  
  const today = new Date();
  const dateString = today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  return (
    <>
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-gold-soft/10">
        <div className="flex items-center justify-between px-4 py-4">
          <div>
            {title ? (
              <>
                <h1 className="font-serif text-xl text-foreground">{title}</h1>
                {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
              </>
            ) : (
              <>
                <p className="text-xs text-muted-foreground">{dateString}</p>
                <h1 className="font-serif text-xl text-foreground mt-0.5">Good Morning, Arjun</h1>
              </>
            )}
          </div>
          
          {showSOS && (
            <button
              onClick={() => setSosOpen(true)}
              className="sos-button flex items-center gap-1.5"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>SOS</span>
            </button>
          )}
        </div>
      </header>
      
      <SOSModal open={sosOpen} onOpenChange={setSosOpen} />
    </>
  );
}
