import HeroSection from "@/components/workout/HeroSection";
import WeekOverview from "@/components/workout/WeekOverview";
import WarmupSection from "@/components/workout/WarmupSection";
import DaySection from "@/components/workout/DaySection";
import CardioSection from "@/components/workout/CardioSection";
import TipsSection from "@/components/workout/TipsSection";
import { weeklyPlan } from "@/data/workoutData";
import { Dumbbell, Heart, Zap } from "lucide-react";

const motivationalQuotes = [
  { text: "Pain is temporary, pride is forever.", icon: Zap },
  { text: "Your only competition is who you were yesterday.", icon: Heart },
  { text: "Discipline is choosing between what you want now and what you want most.", icon: Dumbbell },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <WeekOverview />

      {/* Glowing divider */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4">
        <div className="glow-divider" />
      </div>

      <WarmupSection />

      {/* Glowing divider */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4">
        <div className="glow-divider" />
      </div>

      {/* All 6 days with motivational banners */}
      {weeklyPlan.map((day, i) => (
        <div key={day.day}>
          <DaySection plan={day} />

          {/* Motivational banner between some days */}
          {i < weeklyPlan.length - 1 && i % 2 === 1 && (
            <div className="motivation-banner text-center px-4">
              <div className="relative flex items-center justify-center gap-3">
                {(() => {
                  const quote = motivationalQuotes[Math.floor(i / 2) % motivationalQuotes.length];
                  const IconComponent = quote.icon;
                  return (
                    <>
                      <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 text-primary/60" />
                      <p className="relative text-sm sm:text-lg font-heading text-foreground/70 tracking-wider italic">
                        "{quote.text}"
                      </p>
                      <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 text-primary/60" />
                    </>
                  );
                })()}
              </div>
            </div>
          )}

          {/* Glowing divider */}
          <div className="max-w-7xl mx-auto px-3 sm:px-4">
            <div className="glow-divider" />
          </div>
        </div>
      ))}

      <CardioSection />
      <TipsSection />

      {/* Premium Footer */}
      <footer className="relative py-10 sm:py-14 border-t border-border/30 overflow-hidden">
        {/* Subtle gradient background */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/3 to-transparent" />
        
        <div className="relative max-w-4xl mx-auto text-center px-4">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Dumbbell className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
            <span className="font-heading text-lg sm:text-xl gym-gradient-text">
              Daily Workout
            </span>
          </div>
          <p className="text-foreground/60 text-xs sm:text-sm mb-4 max-w-md mx-auto">
            Stay Consistent · Eat Clean · Sleep Well · Transform in 5 Months
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-[10px] sm:text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
              Progressive Overload
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Nutrition Focus
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              Rest & Recovery
            </span>
          </div>
          <p className="text-muted-foreground/40 text-[9px] sm:text-[10px] mt-6 uppercase tracking-widest">
            Built for results 💪
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
