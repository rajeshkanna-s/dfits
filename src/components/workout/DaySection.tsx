import type { DayPlan } from "@/data/workoutData";
import ExerciseCard from "./ExerciseCard";
import { Dumbbell, Clock } from "lucide-react";

interface DaySectionProps {
  plan: DayPlan;
}

const dayColors: Record<string, string> = {
  "day-monday": "bg-day-monday",
  "day-tuesday": "bg-day-tuesday",
  "day-wednesday": "bg-day-wednesday",
  "day-thursday": "bg-day-thursday",
  "day-friday": "bg-day-friday",
  "day-saturday": "bg-day-saturday",
};

const dayGradients: Record<string, string> = {
  "day-monday": "from-day-monday/10 to-transparent",
  "day-tuesday": "from-day-tuesday/10 to-transparent",
  "day-wednesday": "from-day-wednesday/10 to-transparent",
  "day-thursday": "from-day-thursday/10 to-transparent",
  "day-friday": "from-day-friday/10 to-transparent",
  "day-saturday": "from-day-saturday/10 to-transparent",
};

const dayBorders: Record<string, string> = {
  "day-monday": "border-day-monday/50",
  "day-tuesday": "border-day-tuesday/50",
  "day-wednesday": "border-day-wednesday/50",
  "day-thursday": "border-day-thursday/50",
  "day-friday": "border-day-friday/50",
  "day-saturday": "border-day-saturday/50",
};

const DaySection = ({ plan }: DaySectionProps) => {
  return (
    <section
      id={`day-${plan.day.toLowerCase()}`}
      className="py-8 px-3 sm:py-14 sm:px-4 md:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Day header with gradient background */}
        <div className={`relative rounded-2xl p-4 sm:p-6 mb-6 sm:mb-10 bg-gradient-to-r ${dayGradients[plan.colorClass]} border ${dayBorders[plan.colorClass]} overflow-hidden`}>
          {/* Animated gradient underline */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

          <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-5">
            <span className={`day-pill ${dayColors[plan.colorClass]} text-foreground shadow-lg`}>
              <Dumbbell className="w-3.5 h-3.5 sm:w-4 sm:h-4 icon-hover-float" />
              {plan.label}
            </span>
            <div>
              <h2 className="font-heading text-2xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-wider">
                {plan.day}
              </h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-muted-foreground text-[10px] sm:text-sm uppercase tracking-wider">
                  {plan.focus}
                </span>
                <span className="text-muted-foreground/30">·</span>
                <div className="flex items-center gap-1 text-muted-foreground text-[10px] sm:text-sm">
                  <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  60 min
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sections */}
        {plan.sections.map((section) => (
          <div key={section.title} className="mb-8 sm:mb-12">
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <h3 className="font-heading text-xl sm:text-2xl text-foreground">{section.title}</h3>
              <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
              <span className="gym-badge border"
                style={{
                  background: 'hsl(12 90% 55% / 0.1)',
                  color: 'hsl(12 90% 55%)',
                  borderColor: 'hsl(12 90% 55% / 0.2)',
                }}
              >
                {section.duration}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {section.exercises.map((ex, i) => (
                <ExerciseCard key={ex.name + i} exercise={ex} index={i} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DaySection;
