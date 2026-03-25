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
    <nav className="sticky top-0 z-50 border-b border-white/[0.06]" style={{
      background: 'linear-gradient(135deg, hsl(0 0% 5% / 0.85), hsl(0 0% 8% / 0.9))',
      backdropFilter: 'blur(20px) saturate(1.2)',
      WebkitBackdropFilter: 'blur(20px) saturate(1.2)',
    }}>
      {/* Top accent line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-14 sm:h-16">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="relative">
            <Dumbbell className="w-5 h-5 sm:w-6 sm:h-6 text-primary transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <span className="font-heading text-base sm:text-lg gym-gradient-text font-bold tracking-wider">
            FitLife 360
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-0.5">
          {navItems.map((item, idx) => {
            const Icon = item.icon;
            const active = location.pathname === item.to;
            return (
              <div key={item.to} className="flex items-center">
                <Link
                  to={item.to}
                  className={`relative flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium tracking-wide transition-all duration-300 ${
                    active
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/[0.04]"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 transition-transform duration-300 ${active ? 'scale-110' : ''}`} />
                  {item.label}
                  {active && <span className="nav-active-line" />}
                </Link>
                {idx < navItems.length - 1 && (
                  <span className="w-px h-3 bg-white/[0.06] mx-0.5" />
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 rounded-lg text-foreground hover:bg-white/[0.06] transition-colors active:scale-95"
        >
          <div className="relative w-5 h-5">
            <X className={`absolute inset-0 w-5 h-5 transition-all duration-300 ${open ? 'rotate-0 opacity-100' : 'rotate-90 opacity-0'}`} />
            <Menu className={`absolute inset-0 w-5 h-5 transition-all duration-300 ${open ? '-rotate-90 opacity-0' : 'rotate-0 opacity-100'}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-white/[0.06] mobile-menu-enter" style={{
          background: 'linear-gradient(180deg, hsl(0 0% 6% / 0.97), hsl(0 0% 5% / 0.99))',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}>
          <div className="px-4 py-3 space-y-1">
            {navItems.map((item, idx) => {
              const Icon = item.icon;
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                    active
                      ? "bg-primary/10 text-primary border border-primary/20"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/[0.04] border border-transparent"
                  }`}
                  style={{ animationDelay: `${idx * 0.05}s` }}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                    active ? 'bg-primary/15' : 'bg-white/[0.04]'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  {item.label}
                  {active && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_6px_hsl(12_90%_55%/0.5)]" />
                  )}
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
