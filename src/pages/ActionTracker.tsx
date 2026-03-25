import { useState, useEffect, useMemo } from "react";
import { format, addDays, startOfWeek, eachDayOfInterval, addYears } from "date-fns";
import { CheckSquare, ChevronLeft, ChevronRight, Calendar, Sun, CalendarDays } from "lucide-react";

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

  // Count completions
  const dailyDone = dailyActions.filter((a) => isChecked("daily", a)).length;
  const weeklyDone = weeklyActions.filter((a) => isChecked("weekly", a.name)).length;

  // Week days for quick nav
  const weekDays = eachDayOfInterval({ start: weekStart, end: addDays(weekStart, 6) });

  // Date navigation
  const goDay = (offset: number) => setSelectedDate((d) => addDays(d, offset));

  // Date range for picker
  const minDate = format(new Date(), "yyyy-MM-dd");
  const maxDate = format(addYears(new Date(), 1), "yyyy-MM-dd");

  const dailyPct = Math.round((dailyDone / dailyActions.length) * 100);
  const weeklyPct = Math.round((weeklyDone / weeklyActions.length) * 100);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="relative h-40 sm:h-52 overflow-hidden">
        <img src="/images/actions-hero.jpg" alt="Action Tracker" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6">
          <div className="flex items-center gap-2">
            <CheckSquare className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
            <h1 className="font-heading text-2xl sm:text-4xl gym-gradient-text">Action Tracker</h1>
          </div>
          <p className="text-muted-foreground text-xs sm:text-sm mt-1">Daily & weekly wellness actions</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8 space-y-5">
        {/* Date Nav */}
        <div className="gym-card p-3 sm:p-4">
          <div className="flex items-center justify-between mb-3">
            <button onClick={() => goDay(-1)} className="p-2 rounded-lg hover:bg-muted text-foreground">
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
            <button onClick={() => goDay(1)} className="p-2 rounded-lg hover:bg-muted text-foreground">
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
                  className={`flex-1 min-w-[40px] py-2 rounded-lg text-center transition-colors ${
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
                  }`}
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
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-heading text-sm sm:text-base tracking-wide transition-colors ${
              tab === "daily"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            <Sun className="w-4 h-4" />
            Daily ({dailyDone}/{dailyActions.length})
          </button>
          <button
            onClick={() => setTab("weekly")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-heading text-sm sm:text-base tracking-wide transition-colors ${
              tab === "weekly"
                ? "bg-accent text-accent-foreground"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            <CalendarDays className="w-4 h-4" />
            Weekly ({weeklyDone}/{weeklyActions.length})
          </button>
        </div>

        {/* Progress bar */}
        <div className="gym-card p-3 sm:p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs sm:text-sm text-muted-foreground font-medium">
              {tab === "daily" ? "Today's Progress" : `Week ${format(weekStart, "MMM d")} Progress`}
            </span>
            <span className="text-sm sm:text-base font-heading text-primary">
              {tab === "daily" ? `${dailyPct}%` : `${weeklyPct}%`}
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-secondary overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                tab === "daily"
                  ? "bg-gradient-to-r from-primary to-accent"
                  : "bg-gradient-to-r from-accent to-primary"
              }`}
              style={{ width: `${tab === "daily" ? dailyPct : weeklyPct}%` }}
            />
          </div>
        </div>

        {/* Checklist */}
        <div className="space-y-2">
          {tab === "daily"
            ? dailyActions.map((action) => {
                const checked = isChecked("daily", action);
                return (
                  <button
                    key={action}
                    onClick={() => toggle("daily", action)}
                    className={`w-full flex items-center gap-3 p-3 sm:p-4 rounded-xl transition-all text-left ${
                      checked
                        ? "bg-primary/10 border border-primary/30"
                        : "bg-card border border-border hover:border-primary/20"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 sm:w-6 sm:h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                        checked ? "bg-primary border-primary" : "border-muted-foreground/30"
                      }`}
                    >
                      {checked && (
                        <svg className="w-3 h-3 sm:w-4 sm:h-4 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span
                      className={`text-sm sm:text-base ${
                        checked ? "text-foreground line-through opacity-70" : "text-foreground"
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
                    className={`w-full flex items-center gap-3 p-3 sm:p-4 rounded-xl transition-all text-left ${
                      checked
                        ? "bg-accent/10 border border-accent/30"
                        : "bg-card border border-border hover:border-accent/20"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 sm:w-6 sm:h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                        checked ? "bg-accent border-accent" : "border-muted-foreground/30"
                      }`}
                    >
                      {checked && (
                        <svg className="w-3 h-3 sm:w-4 sm:h-4 text-accent-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1 flex items-center justify-between">
                      <span
                        className={`text-sm sm:text-base ${
                          checked ? "text-foreground line-through opacity-70" : "text-foreground"
                        }`}
                      >
                        {action.name}
                      </span>
                      <span className="text-[10px] sm:text-xs px-2 py-0.5 rounded-full bg-accent/10 text-accent font-semibold border border-accent/10">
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
