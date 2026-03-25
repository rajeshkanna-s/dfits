import { Sparkles, Scissors } from "lucide-react";

const faceCare = [
  "Daily Two Times Face Wash",
  "Daily Serum and Sunscreen",
  "Face Steam",
  "Face Pack (Curd + Coffee Powder + Multani Powder)",
  "Face Detan (Monthly)",
  "G-Juice Daily",
  "Apply Moisturizer",
];

const hairCare = [
  "Hair Wash (Two Days Once)",
  "Weekly Oil Bath (Coconut)",
  "Hair Spray Before Hair Wash",
  "Hair Serum After Hair Wash",
  "Hair Massage (Monthly)",
  "Apply Conditioner",
];

interface RoutineCardProps {
  title: string;
  icon: React.ReactNode;
  items: string[];
  gradient: string;
}

const RoutineCard = ({ title, icon, items, gradient }: RoutineCardProps) => (
  <div className="gym-card overflow-hidden">
    <div className={`px-5 py-4 ${gradient}`}>
      <div className="flex items-center gap-3">
        {icon}
        <h2 className="font-heading text-xl sm:text-2xl text-primary-foreground tracking-wide">{title}</h2>
      </div>
    </div>
    <div className="p-4 sm:p-6 space-y-3">
      {items.map((item, i) => (
        <div
          key={i}
          className="flex items-center gap-4 p-3 sm:p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
        >
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary/15 text-primary flex items-center justify-center text-sm font-bold flex-shrink-0">
            {i + 1}
          </div>
          <span className="text-foreground text-sm sm:text-base">{item}</span>
        </div>
      ))}
    </div>
  </div>
);

const Skincare = () => (
  <div className="min-h-screen bg-background">
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 space-y-6 sm:space-y-8">
      <div className="text-center space-y-2">
        <h1 className="gym-section-header gym-gradient-text">Skin & Hair Care</h1>
        <p className="text-muted-foreground text-sm sm:text-base">Daily & weekly grooming routine</p>
      </div>

      <RoutineCard
        title="Face Care"
        icon={<Sparkles className="w-6 h-6 text-primary-foreground" />}
        items={faceCare}
        gradient="bg-gradient-to-r from-primary to-accent"
      />

      <RoutineCard
        title="Hair Care"
        icon={<Scissors className="w-6 h-6 text-primary-foreground" />}
        items={hairCare}
        gradient="bg-gradient-to-r from-day-tuesday to-primary"
      />
    </div>
  </div>
);

export default Skincare;
