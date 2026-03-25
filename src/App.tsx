import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/layout/Navbar";
import Index from "./pages/Index.tsx";
import MorningRoutine from "./pages/MorningRoutine.tsx";
import ProteinGuide from "./pages/ProteinGuide.tsx";
import Skincare from "./pages/Skincare.tsx";
import Grocery from "./pages/Grocery.tsx";
import MealPlan from "./pages/MealPlan.tsx";
import ActionTracker from "./pages/ActionTracker.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/morning-routine" element={<MorningRoutine />} />
          <Route path="/protein-guide" element={<ProteinGuide />} />
          <Route path="/skincare" element={<Skincare />} />
          <Route path="/grocery" element={<Grocery />} />
          <Route path="/meal-plan" element={<MealPlan />} />
          <Route path="/actions" element={<ActionTracker />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
