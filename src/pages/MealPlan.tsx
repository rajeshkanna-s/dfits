import { UtensilsCrossed, Coffee, Sun } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const breakfastItems = [
  { meal: "4 Egg Whites + 1 Whole Egg Bhurji", details: "2 Multigrain Rotis (6g) + Mint Chutney", protein: "20g", image: "/images/meals/eggs_sweet_potato.png" },
  { meal: "100g Paneer Stuffed Paratha", details: "1 Cup Greek Yogurt (10g) + 1 Tbsp Almond Butter (4g)", protein: "15g", image: "/images/meals/oats_meal.png" },
  { meal: "50g Oats + 1 Scoop Whey Protein", details: "10 Almonds (6g)", protein: "30g", image: "/images/meals/oats_meal.png" },
  { meal: "Moong Dal Chilla (2)", details: "1 Cup Curd (4g) + 1 Tbsp Sunflower Seeds (3g)", protein: "15g", image: "/images/meals/eggs_sweet_potato.png" },
  { meal: "Peanut Butter Banana Smoothie", details: "2 Tbsp PB + 1 Scoop Whey + Milk = 25g", protein: "25g", image: "/images/meals/dry_fruits_juice.png" },
  { meal: "Idli (4) + Sambar (1 Cup)", details: "Coconut Chutney (3g)", protein: "12g", image: "/images/meals/coconut_milk_ginger.png" },
];

const snackItems = [
  { meal: "1 Cup Sprouted Chana Salad", details: "1 Tbsp Chia Seeds (2g)", protein: "12g", image: "/images/meals/carrot_beetroot_juice.png" },
  { meal: "Handful of Roasted Chana + Makhana", details: "1 Glass Milk (6g)", protein: "10g", image: "/images/meals/dry_ginger_pepper.png" },
  { meal: "Whey Protein Shake", details: "1 Kiwi (1g)", protein: "25g", image: "/images/meals/dry_fruits_juice.png" },
  { meal: "100g Greek Yogurt", details: "1 Tbsp Pumpkin Seeds (3g) + Honey", protein: "10g", image: "/images/meals/coconut_milk_ginger.png" },
  { meal: "2 Boiled Eggs", details: "1 Slice Brown Bread (3g)", protein: "12g", image: "/images/meals/eggs_sweet_potato.png" },
  { meal: "Paneer Tikka (100g)", details: "Mint Dip", protein: "18g", image: "/images/meals/eggs_sweet_potato.png" },
  { meal: "Peanut Chikki (1 Piece)", details: "1 Cup Green Tea", protein: "8g", image: "/images/meals/dry_ginger_pepper.png" },
  { meal: "Moong Dal Chivda (50g)", details: "1 Cup Buttermilk (4g)", protein: "12g", image: "/images/meals/dry_ginger_pepper.png" },
  { meal: "Tofu Stir-Fry (100g)", details: "1 Multigrain Toast (3g)", protein: "8g", image: "/images/meals/eggs_sweet_potato.png" },
];

interface MealItem {
  meal: string;
  details: string;
  protein: string;
  image: string;
}

interface MealSectionProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  items: MealItem[];
  accentColor: string;
}

const MealSection = ({ title, subtitle, icon, items }: MealSectionProps) => (
  <div className="space-y-4 sm:space-y-6">
    <div className="gym-card overflow-hidden">
      <div className="px-5 py-4 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, hsl(12 90% 55%), hsl(30 100% 55%))' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
          style={{ backgroundSize: '200% 100%', animation: 'shimmer 4s linear infinite' }}
        />
        <div className="relative flex items-center gap-3">
          <div className="text-white drop-shadow-md">
            {icon}
          </div>
          <div>
            <h2 className="font-heading text-xl sm:text-2xl text-white tracking-wide">{title}</h2>
            <p className="text-white/80 text-xs mt-0.5">{subtitle}</p>
          </div>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 stagger-children">
      {items.map((item, i) => (
        <div key={i} className="gym-card gradient-border flex flex-col group overflow-hidden">
          {/* Image taking top half */}
          <div className="relative h-40 sm:h-48 overflow-hidden bg-secondary/30">
            <img
              src={item.image}
              alt={item.meal}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-card via-card/50 to-transparent" />
            
            {/* Number badge floating */}
            <div className="absolute top-3 left-3">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold shadow-lg bg-card/80 backdrop-blur border text-foreground">
                {i + 1}
              </span>
            </div>

            {/* Protein badge floating */}
            <div className="absolute bottom-3 right-3">
              <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold shadow-lg"
                style={{
                  background: 'hsl(12 90% 55%)',
                  color: 'white',
                  boxShadow: '0 4px 15px hsl(12 90% 55% / 0.4)',
                }}
              >
                {item.protein} Protein
              </span>
            </div>
          </div>

          {/* Details below image */}
          <div className="p-4 sm:p-5 flex-1 flex flex-col justify-center">
            <h4 className="font-heading text-base sm:text-lg font-semibold text-foreground tracking-wide leading-tight mb-2">
              {item.meal}
            </h4>
            <p className="text-muted-foreground text-xs sm:text-sm">
              {item.details}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const MealPlan = () => (
  <div className="min-h-screen bg-background page-enter">
    <PageHero
      title="Meal Plan"
      subtitle="High-protein breakfast & snack options"
      image="/images/meal-plan-hero.jpg"
      icon={<UtensilsCrossed className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />}
    />

    <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 space-y-10 sm:space-y-14">
      <MealSection
        title="Breakfast"
        subtitle="25–30g Protein · Pick 1 option daily"
        icon={<Coffee className="w-6 h-6" />}
        items={breakfastItems}
        accentColor="text-primary"
      />
      <MealSection
        title="Mid-Morning Snack"
        subtitle="15–20g Protein · Pick 1 option daily between meals"
        icon={<Sun className="w-6 h-6" />}
        items={snackItems}
        accentColor="text-accent"
      />
    </div>
  </div>
);

export default MealPlan;
