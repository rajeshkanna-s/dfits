import { warmup } from "@/data/workoutData";
import ExerciseCard from "./ExerciseCard";
import { Flame } from "lucide-react";

const WarmupSection = () => {
  return (
    <section className="py-10 px-3 sm:py-16 sm:px-4 md:px-8 relative">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
          <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-accent/10 border border-accent/20"
            style={{ animation: 'neonPulse 3s ease-in-out infinite' }}
          >
            <Flame className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
          </div>
          <div>
            <h2 className="gym-section-header gym-gradient-text">Daily Warm-Up</h2>
            <p className="text-muted-foreground text-[10px] sm:text-xs uppercase tracking-wider">
              10 minutes · Same every day · No rest between exercises
            </p>
          </div>
        </div>
        <div className="mt-4 sm:mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3 sm:gap-5">
          {warmup.map((ex, i) => (
            <ExerciseCard key={ex.name} exercise={ex} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WarmupSection;
