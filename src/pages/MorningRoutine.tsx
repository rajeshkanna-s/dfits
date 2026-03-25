import { Apple, Leaf, FlaskConical, Coffee } from "lucide-react";

const juices = [
  "Amala + Ginger + Curry Leaves + Cumin + Cucumber + Salt",
  "Coconut Milk + Ginger",
  "Hibiscus + Honey Boiled Water",
  "Pomegranate Juice",
  "Lemon + Ginger + Cumin + Cinnamon + Onion + Honey Tea",
  "Lemon + Honey + Cardamom Tea",
  "Dry Ginger + Pepper + Mustard Powder",
  "Amala + Ginger Tea",
  "Onion + Lemon + Cinnamon + Honey Tea",
  "Papaya Juice",
  "Carrot + Beetroot + Amala + Coconut Milk Juice",
  "Black Resin Tea",
  "Fenugreek-Soaked Water",
  "Clove + Mint + Cinnamon + Ginger + Fenugreek + Honey Tea",
  "Curry Leaves + Amala Tea",
  "Moringa and Triphala Powder Tea",
  "Curry Leaves + Coconut Milk + Honey Juice",
  "Cocoa Powder + Honey Tea",
  "Dry Fruits Juice",
];

const facePacks = [
  "Flax Seeds + Rice Flour",
  "Coffee Powder + Curd + Aloe Vera + Honey",
  "Turmeric + Curd + Milk + Honey",
];

const hairPacks = [
  "Flax Seeds + Curry Leaves + HB + Coconut Milk",
  "Soaked Vendhiyam + Rice + Flax Seeds + Curry Leaves",
  "Oil or Rosemary Spray or [Small Onion + Amla]",
];

const breakfastOptions = [
  "Dry Fruits Juice",
  "Two Eggs + Sweet Potato",
  "Apple + Red Banana",
  "Carrot + Cucumber",
  "Spanish Omlet",
  "Peanut Butter Bread",
  "Oats and Milk",
  "Whey Protein + Banana",
];

interface SectionProps {
  title: string;
  icon: React.ReactNode;
  items: string[];
  color: string;
}

const ListSection = ({ title, icon, items, color }: SectionProps) => (
  <div className="gym-card p-4 sm:p-6">
    <div className="flex items-center gap-3 mb-4">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
        {icon}
      </div>
      <h2 className="font-heading text-lg sm:text-xl text-foreground">{title}</h2>
    </div>
    <div className="grid gap-2">
      {items.map((item, i) => (
        <div
          key={i}
          className="flex items-start gap-3 p-2.5 sm:p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
        >
          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/15 text-primary text-xs font-bold flex items-center justify-center mt-0.5">
            {i + 1}
          </span>
          <span className="text-foreground/90 text-sm">{item}</span>
        </div>
      ))}
    </div>
  </div>
);

const MorningRoutine = () => (
  <div className="min-h-screen bg-background">
    {/* Hero image */}
    <div className="relative h-40 sm:h-52 overflow-hidden">
      <img src="/images/morning-routine-hero.jpg" alt="Morning Routine" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6">
        <h1 className="font-heading text-2xl sm:text-4xl gym-gradient-text">Morning Routine</h1>
        <p className="text-muted-foreground text-xs sm:text-sm mt-1">Daily juices, face packs, hair packs & breakfast</p>
      </div>
    </div>

    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 space-y-6 sm:space-y-8">
      <ListSection
        title="Morning Juices (Pick 1 Daily)"
        icon={<Apple className="w-5 h-5 text-primary-foreground" />}
        items={juices}
        color="bg-primary"
      />
      <ListSection
        title="Face Pack (Weekly)"
        icon={<FlaskConical className="w-5 h-5 text-primary-foreground" />}
        items={facePacks}
        color="bg-accent"
      />
      <ListSection
        title="Hair Pack (Weekly)"
        icon={<Leaf className="w-5 h-5 text-primary-foreground" />}
        items={hairPacks}
        color="bg-day-saturday"
      />
      <ListSection
        title="Breakfast Options"
        icon={<Coffee className="w-5 h-5 text-primary-foreground" />}
        items={breakfastOptions}
        color="bg-day-tuesday"
      />
    </div>
  </div>
);

export default MorningRoutine;
