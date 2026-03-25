import { cardioOptionA, cardioOptionB } from "@/data/workoutData";
import ExerciseCard from "./ExerciseCard";
import { Heart, Flame, Wind } from "lucide-react";

const CardioSection = () => {
  return (
    <section className="py-10 px-3 sm:py-16 sm:px-4 md:px-8 relative">
      {/* Subtle glass background */}
      <div className="absolute inset-0 bg-gradient-to-b from-card/20 via-transparent to-card/20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
          <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-destructive/10 border border-destructive/20"
            style={{ animation: 'neonPulse 2s ease-in-out infinite' }}
          >
            <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-destructive" />
          </div>
          <div>
            <h2 className="gym-section-header gym-gradient-text">Daily Cardio</h2>
            <p className="text-muted-foreground text-[10px] sm:text-xs uppercase tracking-wider">
              20 minutes · Alternate between options daily · Keep heart rate high
            </p>
          </div>
        </div>

        {/* Option A */}
        <div className="mt-6 sm:mt-10 mb-8 sm:mb-12">
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 sm:w-5 sm:h-5 text-orange-400 icon-hover-spin" />
              <h3 className="font-heading text-lg sm:text-2xl text-foreground">
                Option A — High Fat Burn
              </h3>
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-orange-400/30 via-border to-transparent" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
            {cardioOptionA.map((ex, i) => (
              <ExerciseCard key={ex.name} exercise={ex} index={i} />
            ))}
          </div>
        </div>

        {/* Option B */}
        <div>
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <div className="flex items-center gap-2">
              <Wind className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 icon-hover-spin" />
              <h3 className="font-heading text-lg sm:text-2xl text-foreground">
                Option B — Steady State
              </h3>
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-blue-400/30 via-border to-transparent" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
            {cardioOptionB.map((ex, i) => (
              <ExerciseCard key={ex.name} exercise={ex} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CardioSection;
