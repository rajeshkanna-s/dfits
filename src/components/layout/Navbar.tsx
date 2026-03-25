import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Dumbbell, Menu, X, Apple, Beef, Sparkles, ShoppingCart, UtensilsCrossed, CheckSquare } from "lucide-react";

const navItems = [
  { to: "/", label: "Workout", icon: Dumbbell },
  { to: "/morning-routine", label: "Morning", icon: Apple },
  { to: "/meal-plan", label: "Meals", icon: UtensilsCrossed },
  { to: "/protein-guide", label: "Protein", icon: Beef },
  { to: "/skincare", label: "Skincare", icon: Sparkles },
  { to: "/grocery", label: "Grocery", icon: ShoppingCart },
  { to: "/actions", label: "Actions", icon: CheckSquare },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-background/90 backdrop-blur-xl border-b border-border/40">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-14 sm:h-16">
        <Link to="/" className="flex items-center gap-2">
          <Dumbbell className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
          <span className="font-heading text-base sm:text-lg gym-gradient-text">FitLife 360</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium tracking-wide transition-colors ${
                  active
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 rounded-lg text-foreground hover:bg-muted"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-border/40 bg-background/95 backdrop-blur-xl">
          <div className="px-4 py-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? "bg-primary/15 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
