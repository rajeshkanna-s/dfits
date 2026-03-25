import heroImg from "@/assets/hero-gym.jpg";
import { Timer, Calendar, Target, ChevronDown, Zap } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-[50vh] sm:min-h-[60vh] md:min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background image with parallax feel */}
      <div className="absolute inset-0">
        <img src={heroImg} alt="Gym hero" className="w-full h-full object-cover scale-105" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/50" />
      </div>

      {/* Animated accent lines */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-60" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto">
        {/* Sub-badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm mb-4 sm:mb-6">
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
          <div className="group flex items-center justify-center gap-2.5 px-5 py-2.5 sm:py-3 rounded-xl bg-card/60 border border-border/50 backdrop-blur-md transition-all duration-300 hover:border-primary/30 hover:bg-card/80">
            <Timer className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
            <div className="text-left">
              <span className="block text-foreground font-semibold text-sm sm:text-base">1h 30min</span>
              <span className="block text-muted-foreground text-[9px] sm:text-[10px] uppercase tracking-wider">Per Session</span>
            </div>
          </div>
          <div className="group flex items-center justify-center gap-2.5 px-5 py-2.5 sm:py-3 rounded-xl bg-card/60 border border-border/50 backdrop-blur-md transition-all duration-300 hover:border-primary/30 hover:bg-card/80">
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
            <div className="text-left">
              <span className="block text-foreground font-semibold text-sm sm:text-base">6 Days</span>
              <span className="block text-muted-foreground text-[9px] sm:text-[10px] uppercase tracking-wider">Per Week</span>
            </div>
          </div>
          <div className="group flex items-center justify-center gap-2.5 px-5 py-2.5 sm:py-3 rounded-xl bg-card/60 border border-border/50 backdrop-blur-md transition-all duration-300 hover:border-primary/30 hover:bg-card/80">
            <Target className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
            <div className="text-left">
              <span className="block text-foreground font-semibold text-sm sm:text-base">Progressive</span>
              <span className="block text-muted-foreground text-[9px] sm:text-[10px] uppercase tracking-wider">Overload</span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hidden sm:flex flex-col items-center gap-2 text-muted-foreground/50 animate-bounce">
          <span className="text-[10px] uppercase tracking-widest">Scroll to begin</span>
          <ChevronDown className="w-5 h-5" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
