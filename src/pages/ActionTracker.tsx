import { useState, useEffect } from "react";
import { format, addDays, startOfWeek, eachDayOfInterval, addYears } from "date-fns";
import { CheckSquare, ChevronLeft, ChevronRight, Calendar, Sun, CalendarDays } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const dailyActions = [
  "One Glass Water",
  "Vitamin C Drink",
  "Glutathione Tab",
  "One Orange",
  "One Guava",
  "One Carrot",
  "Biotin",
  "Two Boiled Eggs",
  "Fish Oil Tab",
  "Multivitamin Tab",
  "Morning Hair Serum",
  "Night Hair Serum",
  "Morning Face Wash",
  "Morning Face Moisturizer",
  "Morning Face Sunscreen",
  "Evening Face Moisturizer",
  "Evening Face Sunscreen (3PM)",
  "Night Face Wash",
  "Under Eye Cream",
  "Night Cream",
  "Night Face Moisturizer",
  "Daily 4+ Litre Water",
];

const weeklyActions = [
  { name: "Hair Wash", freq: "4 Times" },
  { name: "Chicken", freq: "3 Times" },
  { name: "Keerai", freq: "3 Times" },
  { name: "Oil Bath", freq: "2 Times" },
  { name: "Face Pack", freq: "2 Times" },
  { name: "Hair Pack", freq: "2 Times" },
  { name: "Roller Apply", freq: "2 Times" },
  { name: "Tender Coconut", freq: "4 Times" },
  { name: "Coconut Milk", freq: "3 Times" },
  { name: "Amala Juice", freq: "3 Times" },
  { name: "ABC Juice", freq: "2 Times" },
  { name: "Lem+Hon+Gin Tea", freq: "2 Times" },
  { name: "Curry Leaves Tea", freq: "1 Time" },
  { name: "Eat Curd", freq: "2 Times" },
  { name: "Hair Massage", freq: "2 Times" },
  { name: "Vitamin D Tab", freq: "1 Time" },
  { name: "Dry Nuts Juice", freq: "3 Times" },
  { name: "Red Banana", freq: "4 Times" },
  { name: "Apple", freq: "2 Times" },
  { name: "Straw/Blue Berry", freq: "2 Times" },
];

type CheckData = Record<string, boolean>;

const STORAGE_KEY = "fitlife-action-tracker";

const loadData = (): CheckData => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

const saveData = (data: CheckData) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

const ActionTracker = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [tab, setTab] = useState<"daily" | "weekly">("daily");
  const [checks, setChecks] = useState<CheckData>(loadData);

  useEffect(() => {
    saveData(checks);
  }, [checks]);

  const dateKey = format(selectedDate, "yyyy-MM-dd");
  const weekStart = startOfWeek(selectedDate, { weekStartsOn: 1 });
  const weekKey = format(weekStart, "yyyy-'W'ww");

  const toggle = (type: "daily" | "weekly", actionName: string) => {
    const key = type === "daily" ? `d:${dateKey}:${actionName}` : `w:${weekKey}:${actionName}`;
    setChecks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const isChecked = (type: "daily" | "weekly", actionName: string) => {
    const key = type === "daily" ? `d:${dateKey}:${actionName}` : `w:${weekKey}:${actionName}`;
    return checks[key] || false;
  };

  const dailyDone = dailyActions.filter((a) => isChecked("daily", a)).length;
  const weeklyDone = weeklyActions.filter((a) => isChecked("weekly", a.name)).length;

  const weekDays = eachDayOfInterval({ start: weekStart, end: addDays(weekStart, 6) });

  const goDay = (offset: number) => setSelectedDate((d) => addDays(d, offset));

  const minDate = format(new Date(), "yyyy-MM-dd");
  const maxDate = format(addYears(new Date(), 1), "yyyy-MM-dd");

  const dailyPct = Math.round((dailyDone / dailyActions.length) * 100);
  const weeklyPct = Math.round((weeklyDone / weeklyActions.length) * 100);

  return (
    <div className="min-h-screen bg-background page-enter">
      <PageHero
        title="Action Tracker"
        subtitle="Daily & weekly wellness actions"
        image="/images/actions-hero.jpg"
        icon={<CheckSquare className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />}
      />

      <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8 space-y-5">
        {/* Date Nav */}
        <div className="glass-card p-3 sm:p-4">
          <div className="flex items-center justify-between mb-3">
            <button onClick={() => goDay(-1)} className="p-2 rounded-lg hover:bg-white/[0.06] text-foreground transition-colors active:scale-95">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              <input
                type="date"
                value={dateKey}
                min={minDate}
                max={maxDate}
                onChange={(e) => setSelectedDate(new Date(e.target.value + "T00:00:00"))}
                className="bg-transparent text-foreground text-sm sm:text-base font-heading tracking-wide border-none outline-none cursor-pointer"
              />
            </div>
            <button onClick={() => goDay(1)} className="p-2 rounded-lg hover:bg-white/[0.06] text-foreground transition-colors active:scale-95">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Week strip */}
          <div className="flex gap-1 sm:gap-2 overflow-x-auto scrollbar-hide">
            {weekDays.map((day) => {
              const isSelected = format(day, "yyyy-MM-dd") === dateKey;
              return (
                <button
                  key={day.toISOString()}
                  onClick={() => setSelectedDate(day)}
                  className={`flex-1 min-w-[40px] py-2 rounded-lg text-center transition-all duration-300 ${
                    isSelected
                      ? "text-primary-foreground shadow-lg"
                      : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
                  }`}
                  style={isSelected ? {
                    background: 'linear-gradient(135deg, hsl(12 90% 55%), hsl(30 100% 55%))',
                    boxShadow: '0 4px 15px hsl(12 90% 55% / 0.3)',
                  } : undefined}
                >
                  <div className="text-[9px] sm:text-[10px] font-medium uppercase">{format(day, "EEE")}</div>
                  <div className="text-sm sm:text-base font-bold">{format(day, "d")}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab switch */}
        <div className="flex gap-2">
          <button
            onClick={() => setTab("daily")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-heading text-sm sm:text-base tracking-wide transition-all duration-300 ${
              tab === "daily"
                ? "text-primary-foreground shadow-lg"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
            style={tab === "daily" ? {
              background: 'linear-gradient(135deg, hsl(12 90% 55%), hsl(30 100% 55%))',
              boxShadow: '0 4px 15px hsl(12 90% 55% / 0.3)',
            } : undefined}
          >
            <Sun className="w-4 h-4" />
            Daily ({dailyDone}/{dailyActions.length})
          </button>
          <button
            onClick={() => setTab("weekly")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-heading text-sm sm:text-base tracking-wide transition-all duration-300 ${
              tab === "weekly"
                ? "text-accent-foreground shadow-lg"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
            style={tab === "weekly" ? {
              background: 'linear-gradient(135deg, hsl(30 100% 55%), hsl(12 90% 55%))',
              boxShadow: '0 4px 15px hsl(30 100% 55% / 0.3)',
            } : undefined}
          >
            <CalendarDays className="w-4 h-4" />
            Weekly ({weeklyDone}/{weeklyActions.length})
          </button>
        </div>

        {/* Progress bar */}
        <div className="glass-card p-3 sm:p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs sm:text-sm text-muted-foreground font-medium">
              {tab === "daily" ? "Today's Progress" : `Week ${format(weekStart, "MMM d")} Progress`}
            </span>
            <span className="text-sm sm:text-base font-heading gym-gradient-text font-bold">
              {tab === "daily" ? `${dailyPct}%` : `${weeklyPct}%`}
            </span>
          </div>
          <div className="h-3 rounded-full bg-secondary overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700 ease-out progress-glow"
              style={{
                width: `${tab === "daily" ? dailyPct : weeklyPct}%`,
                background: tab === "daily"
                  ? 'linear-gradient(90deg, hsl(12 90% 55%), hsl(30 100% 55%))'
                  : 'linear-gradient(90deg, hsl(30 100% 55%), hsl(12 90% 55%))',
              }}
            />
          </div>
        </div>

        {/* Checklist */}
        <div className="space-y-2 stagger-children">
          {tab === "daily"
            ? dailyActions.map((action) => {
                const checked = isChecked("daily", action);
                return (
                  <button
                    key={action}
                    onClick={() => toggle("daily", action)}
                    className={`w-full flex items-center gap-3 p-3 sm:p-4 rounded-xl transition-all duration-300 text-left ${
                      checked
                        ? "border"
                        : "bg-card border border-white/[0.06] hover:border-primary/20"
                    }`}
                    style={checked ? {
                      background: 'hsl(12 90% 55% / 0.08)',
                      borderColor: 'hsl(12 90% 55% / 0.25)',
                    } : undefined}
                  >
                    <div
                      className={`w-5 h-5 sm:w-6 sm:h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                        checked ? "border-primary" : "border-muted-foreground/30"
                      }`}
                      style={checked ? { background: 'linear-gradient(135deg, hsl(12 90% 55%), hsl(30 100% 55%))' } : undefined}
                    >
                      {checked && (
                        <svg className="w-3 h-3 sm:w-4 sm:h-4 text-white check-pop" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span
                      className={`text-sm sm:text-base transition-all duration-300 ${
                        checked ? "text-foreground/60 line-through" : "text-foreground"
                      }`}
                    >
                      {action}
                    </span>
                  </button>
                );
              })
            : weeklyActions.map((action) => {
                const checked = isChecked("weekly", action.name);
                return (
                  <button
                    key={action.name}
                    onClick={() => toggle("weekly", action.name)}
                    className={`w-full flex items-center gap-3 p-3 sm:p-4 rounded-xl transition-all duration-300 text-left ${
                      checked
                        ? "border"
                        : "bg-card border border-white/[0.06] hover:border-accent/20"
                    }`}
                    style={checked ? {
                      background: 'hsl(30 100% 55% / 0.08)',
                      borderColor: 'hsl(30 100% 55% / 0.25)',
                    } : undefined}
                  >
                    <div
                      className={`w-5 h-5 sm:w-6 sm:h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                        checked ? "border-accent" : "border-muted-foreground/30"
                      }`}
                      style={checked ? { background: 'linear-gradient(135deg, hsl(30 100% 55%), hsl(12 90% 55%))' } : undefined}
                    >
                      {checked && (
                        <svg className="w-3 h-3 sm:w-4 sm:h-4 text-white check-pop" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1 flex items-center justify-between">
                      <span
                        className={`text-sm sm:text-base transition-all duration-300 ${
                          checked ? "text-foreground/60 line-through" : "text-foreground"
                        }`}
                      >
                        {action.name}
                      </span>
                      <span className="text-[10px] sm:text-xs px-2 py-0.5 rounded-full font-semibold"
                        style={{
                          background: 'hsl(30 100% 55% / 0.1)',
                          color: 'hsl(30 100% 55%)',
                          border: '1px solid hsl(30 100% 55% / 0.15)',
                        }}
                      >
                        {action.freq}
                      </span>
                    </div>
                  </button>
                );
              })}
        </div>
      </div>
    </div>
  );
};

export default ActionTracker;
