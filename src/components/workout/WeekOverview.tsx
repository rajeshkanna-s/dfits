import { weeklyPlan } from "@/data/workoutData";
import { Moon } from "lucide-react";

const dayColorsBg: Record<string, string> = {
  "day-monday": "bg-day-monday/15 border-day-monday/40 hover:border-day-monday hover:bg-day-monday/25",
  "day-tuesday": "bg-day-tuesday/15 border-day-tuesday/40 hover:border-day-tuesday hover:bg-day-tuesday/25",
  "day-wednesday": "bg-day-wednesday/15 border-day-wednesday/40 hover:border-day-wednesday hover:bg-day-wednesday/25",
  "day-thursday": "bg-day-thursday/15 border-day-thursday/40 hover:border-day-thursday hover:bg-day-thursday/25",
  "day-friday": "bg-day-friday/15 border-day-friday/40 hover:border-day-friday hover:bg-day-friday/25",
  "day-saturday": "bg-day-saturday/15 border-day-saturday/40 hover:border-day-saturday hover:bg-day-saturday/25",
};

const dayEmoji: Record<string, string> = {
  "day-monday": "🔥",
  "day-tuesday": "💪",
  "day-wednesday": "🔥",
  "day-thursday": "💪",
  "day-friday": "⚡",
  "day-saturday": "🦵",
};

const WeekOverview = () => {
  const scrollToDay = (dayName: string) => {
    const el = document.getElementById(`day-${dayName.toLowerCase()}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="py-10 px-3 sm:py-16 sm:px-4 md:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-6 sm:mb-10 page-enter">
          <h2 className="gym-section-header gym-gradient-text mb-2">Weekly Structure</h2>
          <p className="text-muted-foreground text-xs sm:text-sm">Click any day to jump to its workout</p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-7 lg:gap-3 stagger-children">
          {weeklyPlan.map((day) => (
            <button
              key={day.day}
              onClick={() => scrollToDay(day.day)}
              className={`rounded-xl border p-3 sm:p-4 text-center transition-all duration-300 cursor-pointer group ${dayColorsBg[day.colorClass]}`}
            >
              <span className="text-lg sm:text-xl block mb-1 transition-transform duration-300 group-hover:scale-125 inline-block">
                {dayEmoji[day.colorClass]}
              </span>
              <p className="font-heading text-base sm:text-lg font-semibold text-foreground">{day.label}</p>
              <p className="text-muted-foreground text-[10px] sm:text-xs mt-0.5 sm:mt-1 leading-tight">{day.focus}</p>
            </button>
          ))}
          <div className="rounded-xl border border-border/40 bg-muted/20 p-3 sm:p-4 text-center transition-all duration-300 hover:bg-muted/30 group">
            <Moon className="w-5 h-5 sm:w-6 sm:h-6 mx-auto mb-1 text-indigo-400 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
            <p className="font-heading text-base sm:text-lg font-semibold text-foreground">SUN</p>
            <p className="text-muted-foreground text-[10px] sm:text-xs mt-0.5 sm:mt-1">Rest & Recover</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeekOverview;
