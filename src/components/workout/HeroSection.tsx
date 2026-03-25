import heroImg from "@/assets/hero-gym.jpg";
import { Timer, Calendar, Target, ChevronDown, Zap } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-[50vh] sm:min-h-[60vh] md:min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={heroImg} alt="Gym hero" className="w-full h-full object-cover scale-105" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/70 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/50" />
      </div>

      {/* Animated gradient orbs */}
      <div className="hero-orb w-64 h-64 sm:w-96 sm:h-96 -top-20 right-[5%] bg-primary/8" style={{ animationDelay: "0s" }} />
      <div className="hero-orb w-48 h-48 sm:w-72 sm:h-72 bottom-10 left-[10%] bg-accent/6" style={{ animationDelay: "-5s" }} />
      <div className="hero-orb w-32 h-32 sm:w-56 sm:h-56 top-[40%] right-[30%] bg-purple-500/5" style={{ animationDelay: "-8s" }} />

      {/* Top accent line */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-60" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto page-enter">
        {/* Sub-badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border backdrop-blur-md mb-4 sm:mb-6"
          style={{
            background: 'hsl(12 90% 55% / 0.08)',
            borderColor: 'hsl(12 90% 55% / 0.2)',
            animation: 'neonPulse 3s ease-in-out infinite',
          }}
        >
          <Zap className="w-3.5 h-3.5 text-primary" />
          <span className="text-[11px] sm:text-xs font-semibold text-primary uppercase tracking-widest">
            5-Month Transformation Program
          </span>
        </div>

        <h1 className="font-heading text-4xl sm:text-6xl md:text-8xl font-bold gym-gradient-text mb-3 sm:mb-5 leading-[0.95]">
          Daily Workout
        </h1>
        <p className="text-foreground/60 text-base sm:text-xl md:text-2xl mb-2 sm:mb-4 font-light tracking-wide">
          Build Muscle · Burn Fat · Transform Your Body
        </p>
        <p className="text-foreground/40 text-xs sm:text-sm mb-6 sm:mb-10 max-w-xl mx-auto">
          A scientifically structured 6-day program targeting abs, chest, shoulders, and legs with progressive overload principles
        </p>

        {/* Stats row */}
        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 mb-6 sm:mb-10">
          {[
            { icon: Timer, label: "1h 30min", sub: "Per Session", color: "text-primary" },
            { icon: Calendar, label: "6 Days", sub: "Per Week", color: "text-accent" },
            { icon: Target, label: "Progressive", sub: "Overload", color: "text-green-400" },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="group glass-card flex items-center justify-center gap-2.5 px-5 py-2.5 sm:py-3 transition-all duration-300 hover:border-primary/20"
              style={{
                animationDelay: `${i * 0.1}s`,
                animation: 'fadeInUp 0.6s ease both',
              }}
            >
              <stat.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${stat.color} transition-transform duration-300 group-hover:scale-110`} />
              <div className="text-left">
                <span className="block text-foreground font-semibold text-sm sm:text-base">{stat.label}</span>
                <span className="block text-muted-foreground text-[9px] sm:text-[10px] uppercase tracking-wider">{stat.sub}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="hidden sm:flex flex-col items-center gap-2 text-muted-foreground/50">
          <span className="text-[10px] uppercase tracking-widest">Scroll to begin</span>
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/20 flex justify-center pt-2">
            <div className="w-1 h-2.5 rounded-full bg-primary/60 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
