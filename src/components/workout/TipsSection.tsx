import { ShieldCheck, Utensils, TrendingUp, Moon, AlertTriangle, Trophy } from "lucide-react";

const tips = [
  {
    icon: TrendingUp,
    title: "Progressive Overload",
    desc: "Increase weight every 1–2 weeks or add reps. This is the #1 rule for growth.",
    accent: "text-green-400",
    bg: "bg-green-400/10 border-green-400/15",
    glow: "0 0 20px hsl(140 60% 50% / 0.1)",
  },
  {
    icon: Utensils,
    title: "Diet Is Key",
    desc: "1.5–2g protein per kg body weight. Reduce sugar & fried food. Add eggs, chicken, paneer, veggies.",
    accent: "text-amber-400",
    bg: "bg-amber-400/10 border-amber-400/15",
    glow: "0 0 20px hsl(45 90% 55% / 0.1)",
  },
  {
    icon: ShieldCheck,
    title: "Belly Fat Reality",
    desc: "Spot reduction is NOT possible. Fat loss = cardio + calorie control. Stay consistent.",
    accent: "text-primary",
    bg: "bg-primary/10 border-primary/15",
    glow: "0 0 20px hsl(12 90% 55% / 0.1)",
  },
  {
    icon: Moon,
    title: "Recovery",
    desc: "8 hours of sleep minimum. Your muscles grow during rest, not during workouts.",
    accent: "text-indigo-400",
    bg: "bg-indigo-400/10 border-indigo-400/15",
    glow: "0 0 20px hsl(240 60% 60% / 0.1)",
  },
  {
    icon: AlertTriangle,
    title: "Safety First",
    desc: "Use a mat on tile floors. Secure weights tightly. Check bar balance before every set.",
    accent: "text-yellow-400",
    bg: "bg-yellow-400/10 border-yellow-400/15",
    glow: "0 0 20px hsl(55 90% 55% / 0.1)",
  },
];

const timeline = [
  { month: "Month 1", result: "Strength increase, slight fat loss", emoji: "💪", progress: "20%" },
  { month: "Month 2", result: "Visible chest + shoulder shape", emoji: "🔥", progress: "40%" },
  { month: "Month 3", result: "Belly reduction starts", emoji: "⚡", progress: "60%" },
  { month: "Month 4", result: "Abs outline visible", emoji: "🏆", progress: "80%" },
  { month: "Month 5", result: "Defined 6-pack (if diet is strict)", emoji: "🎯", progress: "100%" },
];

const TipsSection = () => {
  return (
    <section className="py-10 px-3 sm:py-16 sm:px-4 md:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        {/* Motivational quote */}
        <div className="motivation-banner rounded-2xl mb-10 sm:mb-16 text-center px-6">
          <p className="relative text-lg sm:text-2xl md:text-3xl font-heading text-foreground/90 tracking-wide italic">
            "The body achieves what the mind believes"
          </p>
          <p className="relative text-muted-foreground text-xs sm:text-sm mt-2">— Push Beyond Your Limits</p>
        </div>

        <div className="text-center mb-8 sm:mb-12">
          <h2 className="gym-section-header gym-gradient-text mb-2">Critical Rules & Timeline</h2>
          <p className="text-muted-foreground text-xs sm:text-sm">
            Follow these principles for maximum results
          </p>
        </div>

        {/* Tips grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 mb-12 sm:mb-16 stagger-children">
          {tips.map((tip) => (
            <div
              key={tip.title}
              className={`gym-card p-5 sm:p-6 border ${tip.bg} group transition-all duration-300`}
              style={{ '--hover-glow': tip.glow } as React.CSSProperties}
            >
              <div className={`inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl ${tip.bg} mb-3 sm:mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                <tip.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${tip.accent}`} />
              </div>
              <h3 className="font-heading text-lg sm:text-xl text-foreground mb-1.5 sm:mb-2">
                {tip.title}
              </h3>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">{tip.desc}</p>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="text-center mb-6 sm:mb-10">
          <div className="inline-flex items-center gap-2 mb-3">
            <Trophy className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
            <h3 className="font-heading text-xl sm:text-3xl text-foreground">
              Your Transformation Timeline
            </h3>
          </div>
          <p className="text-muted-foreground text-xs sm:text-sm">
            What to expect with consistent effort
          </p>
        </div>

        <div className="relative">
          {/* Animated connecting line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-[2px] -translate-y-1/2 z-0 overflow-hidden">
            <div className="w-full h-full bg-gradient-to-r from-primary/40 via-accent/40 to-green-400/40"
              style={{
                backgroundSize: '200% 100%',
                animation: 'gradientShift 4s ease infinite',
              }}
            />
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4 relative z-10 stagger-children">
            {timeline.map((t) => (
              <div key={t.month} className="gym-card p-4 sm:p-5 text-center relative gradient-border">
                <span className="text-2xl sm:text-3xl block mb-2">{t.emoji}</span>
                <div className="inline-block gym-badge text-[10px] sm:text-xs mb-2 sm:mb-3"
                  style={{
                    background: 'linear-gradient(135deg, hsl(12 90% 55%), hsl(30 100% 55%))',
                    color: 'white',
                  }}
                >
                  {t.month}
                </div>
                <p className="text-foreground text-xs sm:text-sm font-medium">{t.result}</p>
                {/* Glowing progress bar */}
                <div className="mt-3 h-1.5 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent progress-glow"
                    style={{ width: t.progress, transition: 'width 1s ease' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TipsSection;
