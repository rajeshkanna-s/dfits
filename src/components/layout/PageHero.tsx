import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

interface PageHeroProps {
  title: string;
  subtitle: string;
  image: string;
  icon?: React.ReactNode;
}

const PageHero = ({ title, subtitle, image, icon }: PageHeroProps) => {
  return (
    <div className="relative h-48 sm:h-64 md:h-72 overflow-hidden">
      {/* Background image */}
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover scale-105 transition-transform duration-700"
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/40 via-transparent to-background/40" />

      {/* Animated gradient orbs */}
      <div
        className="hero-orb w-32 h-32 sm:w-48 sm:h-48 top-0 right-[10%] bg-primary/10"
        style={{ animationDelay: "0s" }}
      />
      <div
        className="hero-orb w-24 h-24 sm:w-36 sm:h-36 bottom-0 left-[20%] bg-accent/10"
        style={{ animationDelay: "-4s" }}
      />

      {/* Top accent line */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 mb-2 sm:mb-3">
            <Link
              to="/"
              className="flex items-center gap-1 text-muted-foreground/60 hover:text-primary transition-colors text-[10px] sm:text-xs"
            >
              <Home className="w-3 h-3" />
              Home
            </Link>
            <ChevronRight className="w-3 h-3 text-muted-foreground/30" />
            <span className="text-primary/80 text-[10px] sm:text-xs font-medium">{title}</span>
          </div>

          <div className="flex items-center gap-3">
            {icon && (
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/15 border border-primary/20 backdrop-blur-sm flex items-center justify-center">
                {icon}
              </div>
            )}
            <div>
              <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl gym-gradient-text font-bold leading-tight">
                {title}
              </h1>
              <p className="text-muted-foreground text-xs sm:text-sm mt-0.5 sm:mt-1">{subtitle}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageHero;
