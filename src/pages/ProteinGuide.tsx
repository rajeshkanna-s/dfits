import { Beef } from "lucide-react";

const proteinData = [
  { food: "Chicken (cooked, 100g)", protein: "27", calories: "165" },
  { food: "Paneer (100g)", protein: "18", calories: "265" },
  { food: "Oats (dry, 100g)", protein: "13", calories: "389" },
  { food: "Raw Peanuts (boiled, 100g)", protein: "13", calories: "318" },
  { food: "Black Channa (boiled, 100g)", protein: "8.9", calories: "164" },
  { food: "White Channa (boiled, 100g)", protein: "9", calories: "164" },
  { food: "Green Moong (boiled, 100g)", protein: "7", calories: "105" },
  { food: "Pumpkin Seeds (28g, ~1oz)", protein: "7", calories: "151" },
  { food: "Egg (bhurji, 1)", protein: "7", calories: "110" },
  { food: "Egg (omelette, 1)", protein: "6.8", calories: "94" },
  { food: "Egg (1 whole)", protein: "6", calories: "70" },
  { food: "Green Peas (cooked, 100g)", protein: "5.4", calories: "84" },
  { food: "Peanut Butter (1 tbsp ~16g)", protein: "4", calories: "94" },
  { food: "Dry Fruits (mixed, 50g)", protein: "4", calories: "150" },
  { food: "Egg White (boiled, 1)", protein: "3.6", calories: "17" },
  { food: "Curd (100g)", protein: "3.5", calories: "61" },
  { food: "Wheat Bread (1 slice)", protein: "3.5", calories: "70" },
  { food: "Almonds (soaked/not, 10 pcs)", protein: "2.5", calories: "70" },
  { food: "Guava (100g)", protein: "2.6", calories: "68" },
  { food: "Spinach (Palak, cooked 100g)", protein: "2.9", calories: "23" },
  { food: "Broccoli (cooked, 100g)", protein: "2.8", calories: "35" },
  { food: "Mushrooms (cooked, 100g)", protein: "3.1", calories: "28" },
  { food: "Dry Grapes (raisins, 100g)", protein: "3.1", calories: "299" },
  { food: "Milk (cow, 100ml)", protein: "3.2", calories: "61" },
  { food: "Dry Fruits Juice (nuts mix)", protein: "3-5", calories: "120-180" },
  { food: "Walnuts (5 halves ~14g)", protein: "2", calories: "93" },
  { food: "Dry Fig (2 pieces ~40g)", protein: "1", calories: "100" },
  { food: "Beetroot Juice (100ml)", protein: "1", calories: "43" },
  { food: "Carrot Juice (100ml)", protein: "0.9", calories: "39" },
  { food: "Carrot (100g)", protein: "0.9", calories: "41" },
  { food: "Pomegranate Juice (100ml)", protein: "0.1", calories: "54" },
  { food: "Dates (3 pieces ~24g)", protein: "0.6", calories: "66" },
  { food: "Watermelon (100g)", protein: "0.6", calories: "30" },
  { food: "Cucumber (100g)", protein: "0.7", calories: "16" },
  { food: "Watermelon Juice (100ml)", protein: "0.2", calories: "30" },
  { food: "Butter (10g)", protein: "0.1", calories: "72" },
];

const ProteinGuide = () => (
  <div className="min-h-screen bg-background">
    {/* Hero image */}
    <div className="relative h-40 sm:h-52 overflow-hidden">
      <img src="/images/protein-hero.jpg" alt="Protein Guide" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6">
        <div className="flex items-center gap-2">
          <Beef className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
          <h1 className="font-heading text-2xl sm:text-4xl gym-gradient-text">Food Protein Levels</h1>
        </div>
        <p className="text-muted-foreground text-xs sm:text-sm mt-1">Quick reference for protein & calorie content</p>
      </div>
    </div>

    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 space-y-6">
      <div className="gym-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border bg-primary/10">
                <th className="px-3 sm:px-5 py-3 text-xs sm:text-sm font-heading text-primary tracking-wide">#</th>
                <th className="px-3 sm:px-5 py-3 text-xs sm:text-sm font-heading text-primary tracking-wide">Food Item</th>
                <th className="px-3 sm:px-5 py-3 text-xs sm:text-sm font-heading text-primary tracking-wide text-right">Protein (g)</th>
                <th className="px-3 sm:px-5 py-3 text-xs sm:text-sm font-heading text-primary tracking-wide text-right">Calories (kcal)</th>
              </tr>
            </thead>
            <tbody>
              {proteinData.map((item, i) => (
                <tr
                  key={i}
                  className={`border-b border-border/30 transition-colors hover:bg-secondary/50 ${
                    i % 2 === 0 ? "bg-card" : "bg-secondary/20"
                  }`}
                >
                  <td className="px-3 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm text-muted-foreground">{i + 1}</td>
                  <td className="px-3 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm text-foreground">{item.food}</td>
                  <td className="px-3 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm text-primary font-semibold text-right">{item.protein}</td>
                  <td className="px-3 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm text-accent font-semibold text-right">{item.calories}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
);

export default ProteinGuide;
