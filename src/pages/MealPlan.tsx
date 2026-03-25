import { UtensilsCrossed, Coffee, Sun } from "lucide-react";

const breakfastItems = [
  { meal: "4 Egg Whites + 1 Whole Egg Bhurji", details: "2 Multigrain Rotis (6g) + Mint Chutney", protein: "20g" },
  { meal: "100g Paneer Stuffed Paratha", details: "1 Cup Greek Yogurt (10g) + 1 Tbsp Almond Butter (4g)", protein: "15g" },
  { meal: "50g Oats + 1 Scoop Whey Protein", details: "10 Almonds (6g)", protein: "30g" },
  { meal: "Moong Dal Chilla (2)", details: "1 Cup Curd (4g) + 1 Tbsp Sunflower Seeds (3g)", protein: "15g" },
  { meal: "Peanut Butter Banana Smoothie", details: "2 Tbsp PB + 1 Scoop Whey + Milk = 25g", protein: "25g" },
  { meal: "Idli (4) + Sambar (1 Cup)", details: "Coconut Chutney (3g)", protein: "12g" },
];

const snackItems = [
  { meal: "1 Cup Sprouted Chana Salad", details: "1 Tbsp Chia Seeds (2g)", protein: "12g" },
  { meal: "Handful of Roasted Chana + Makhana", details: "1 Glass Milk (6g)", protein: "10g" },
  { meal: "Whey Protein Shake", details: "1 Kiwi (1g)", protein: "25g" },
  { meal: "100g Greek Yogurt", details: "1 Tbsp Pumpkin Seeds (3g) + Honey", protein: "10g" },
  { meal: "2 Boiled Eggs", details: "1 Slice Brown Bread (3g)", protein: "12g" },
  { meal: "Paneer Tikka (100g)", details: "Mint Dip", protein: "18g" },
  { meal: "Peanut Chikki (1 Piece)", details: "1 Cup Green Tea", protein: "8g" },
  { meal: "Moong Dal Chivda (50g)", details: "1 Cup Buttermilk (4g)", protein: "12g" },
  { meal: "Tofu Stir-Fry (100g)", details: "1 Multigrain Toast (3g)", protein: "8g" },
];

interface MealSectionProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  items: { meal: string; details: string; protein: string }[];
  accentColor: string;
}

const MealSection = ({ title, subtitle, icon, items, accentColor }: MealSectionProps) => (
  <div className="gym-card overflow-hidden">
    <div className="px-4 sm:px-6 py-4 bg-gradient-to-r from-primary/10 to-accent/5 border-b border-border/30">
      <div className="flex items-center gap-3">
        {icon}
        <div>
          <h2 className="font-heading text-lg sm:text-xl text-foreground tracking-wide">{title}</h2>
          <p className="text-muted-foreground text-xs">{subtitle}</p>
        </div>
      </div>
    </div>
    <div className="p-3 sm:p-5 space-y-3">
      {items.map((item, i) => (
        <div
          key={i}
          className="flex items-start gap-3 p-3 sm:p-4 rounded-xl bg-secondary/40 hover:bg-secondary/70 transition-colors"
        >
          <span className={`flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold ${accentColor}`}>
            {i + 1}
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-foreground text-sm font-semibold">{item.meal}</p>
            <p className="text-muted-foreground text-xs mt-0.5">{item.details}</p>
          </div>
          <span className="flex-shrink-0 px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[10px] sm:text-xs font-bold border border-primary/10">
            {item.protein}
          </span>
        </div>
      ))}
    </div>
  </div>
);

const MealPlan = () => (
  <div className="min-h-screen bg-background">
    {/* Hero image */}
    <div className="relative h-40 sm:h-52 overflow-hidden">
      <img src="/images/meal-plan-hero.jpg" alt="Meal Plan" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6">
        <div className="flex items-center gap-2">
          <UtensilsCrossed className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
          <h1 className="font-heading text-2xl sm:text-4xl gym-gradient-text">Meal Plan</h1>
        </div>
        <p className="text-muted-foreground text-xs sm:text-sm mt-1">High-protein breakfast & snack options</p>
      </div>
    </div>

    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 space-y-6 sm:space-y-8">
      <MealSection
        title="Breakfast (25–30g Protein)"
        subtitle="Pick 1 option daily"
        icon={<Coffee className="w-5 h-5 text-primary" />}
        items={breakfastItems}
        accentColor="bg-primary/15 text-primary"
      />
      <MealSection
        title="Mid-Morning Snack (15–20g Protein)"
        subtitle="Pick 1 option daily between meals"
        icon={<Sun className="w-5 h-5 text-accent" />}
        items={snackItems}
        accentColor="bg-accent/15 text-accent"
      />
    </div>
  </div>
);

export default MealPlan;
