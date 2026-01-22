import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Academics from "./pages/Academics";
import Mess from "./pages/Mess";
import Services from "./pages/Services";
import More from "./pages/More";
import Placements from "./pages/Placements";
import Automations from "./pages/Automations";
import Governance from "./pages/Governance";
import LeaveOutpass from "./pages/LeaveOutpass";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/mess" element={<Mess />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/leave" element={<LeaveOutpass />} />
          <Route path="/more" element={<More />} />
          <Route path="/more/placements" element={<Placements />} />
          <Route path="/more/automations" element={<Automations />} />
          <Route path="/more/governance" element={<Governance />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
