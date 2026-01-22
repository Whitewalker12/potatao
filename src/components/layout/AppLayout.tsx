import { ReactNode } from "react";
import { BottomNav } from "./BottomNav";
import { Header } from "./Header";

interface AppLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  showSOS?: boolean;
  showHeader?: boolean;
}

export function AppLayout({ 
  children, 
  title, 
  subtitle, 
  showSOS = true,
  showHeader = true 
}: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-background pb-20">
      {showHeader && <Header title={title} subtitle={subtitle} showSOS={showSOS} />}
      <main className="px-4 py-4">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
