import { Apple, Leaf, FlaskConical, Coffee } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const juices = [
  { name: "Amala + Ginger + Curry Leaves + Cumin + Cucumber + Salt", image: "/images/morning/amla_ginger_juice.png" },
  { name: "Coconut Milk + Ginger", image: "/images/morning/coconut_milk_ginger.png" },
  { name: "Hibiscus + Honey Boiled Water", image: "/images/morning/hibiscus_honey_tea.png" },
  { name: "Pomegranate Juice", image: "/images/morning/pomegranate_juice.png" },
  { name: "Lemon + Ginger + Cumin + Cinnamon + Onion + Honey Tea", image: "/images/morning/lemon_ginger_tea.png" },
  { name: "Lemon + Honey + Cardamom Tea", image: "/images/morning/lemon_ginger_tea.png" },
  { name: "Dry Ginger + Pepper + Mustard Powder", image: "/images/morning/dry_ginger_pepper.png" },
  { name: "Amala + Ginger Tea", image: "/images/morning/amla_ginger_juice.png" },
  { name: "Onion + Lemon + Cinnamon + Honey Tea", image: "/images/morning/lemon_ginger_tea.png" },
  { name: "Papaya Juice", image: "/images/morning/papaya_juice.png" },
  { name: "Carrot + Beetroot + Amala + Coconut Milk Juice", image: "/images/morning/carrot_beetroot_juice.png" },
  { name: "Black Resin Tea", image: "/images/morning/black_resin_tea.png" },
  { name: "Fenugreek-Soaked Water", image: "/images/morning/lemon_ginger_tea.png" },
  { name: "Clove + Mint + Cinnamon + Ginger + Fenugreek + Honey Tea", image: "/images/morning/dry_ginger_pepper.png" },
  { name: "Curry Leaves + Amala Tea", image: "/images/morning/curry_leaves_tea.png" },
  { name: "Moringa and Triphala Powder Tea", image: "/images/morning/moringa_tea.png" },
  { name: "Curry Leaves + Coconut Milk + Honey Juice", image: "/images/morning/curry_leaves_tea.png" },
  { name: "Cocoa Powder + Honey Tea", image: "/images/morning/black_resin_tea.png" },
  { name: "Dry Fruits Juice", image: "/images/morning/dry_fruits_juice.png" },
];

const facePacks = [
  { name: "Flax Seeds + Rice Flour", image: "/images/skincare/face-pack.png" },
  { name: "Coffee Powder + Curd + Aloe Vera + Honey", image: "/images/skincare/face-pack.png" },
  { name: "Turmeric + Curd + Milk + Honey", image: "/images/skincare/face-pack.png" },
];

const hairPacks = [
  { name: "Flax Seeds + Curry Leaves + HB + Coconut Milk", image: "/images/skincare/hair-massage.png" },
  { name: "Soaked Vendhiyam + Rice + Flax Seeds + Curry Leaves", image: "/images/skincare/hair-massage.png" },
  { name: "Oil or Rosemary Spray or [Small Onion + Amla]", image: "/images/skincare/hair-spray.png" },
];

const breakfasts = [
  { name: "Dry Fruits Juice", image: "/images/morning/dry_fruits_juice.png" },
  { name: "Two Eggs + Sweet Potato", image: "/images/morning/eggs_sweet_potato.png" },
  { name: "Apple + Red Banana Juice", image: "/images/morning/apple_banana_juice.png" },
  { name: "Carrot + Cucumber Juice", image: "/images/morning/carrot_beetroot_juice.png" },
  { name: "Spanish Omlet", image: "/images/morning/eggs_sweet_potato.png" },
  { name: "Peanut Butter Bread", image: "/images/morning/oats_meal.png" },
  { name: "Oats and Milk", image: "/images/morning/oats_meal.png" },
  { name: "Whey Protein + Banana shake", image: "/images/morning/apple_banana_juice.png" },
];

interface RoutineItem {
  name: string;
  image: string;
}

interface SectionProps {
  title: string;
  icon: React.ReactNode;
  items: RoutineItem[];
  color: string;
}

const ListSection = ({ title, icon, items, color }: SectionProps) => (
  <div className="space-y-4 sm:space-y-6">
    <div className={`gym-card overflow-hidden`}>
      <div className={`px-5 py-4 ${color} relative overflow-hidden`}>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
          style={{ backgroundSize: '200% 100%', animation: 'shimmer 6s linear infinite' }}
        />
        <div className="relative flex items-center gap-3">
          {icon}
          <h2 className="font-heading text-xl sm:text-2xl text-primary-foreground tracking-wide">{title}</h2>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 stagger-children">
      {items.map((item, i) => (
        <div key={i} className="gym-card gradient-border group">
          <div className="relative overflow-hidden rounded-t-xl bg-secondary/30">
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              className="w-full h-36 sm:h-44 object-cover transition-transform duration-700 group-hover:scale-110"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = "/images/skincare/face-wash.png"; // Fallback image if anything fails
              }}
            />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-card via-card/50 to-transparent" />
            <div className="absolute top-2 left-2 sm:top-3 sm:left-3">
              <span className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full text-xs sm:text-sm font-bold shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, hsl(12 90% 55%), hsl(30 100% 55%))',
                  color: 'white',
                  boxShadow: '0 4px 15px hsl(12 90% 55% / 0.3)',
                }}
              >
                {i + 1}
              </span>
            </div>
          </div>
          <div className="p-3 sm:p-4">
            <h4 className="font-heading text-xs sm:text-sm font-semibold text-foreground tracking-wide leading-snug">
              {item.name}
            </h4>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const MorningRoutine = () => (
  <div className="min-h-screen bg-background page-enter">
    <PageHero
      title="Morning Routine"
      subtitle="Daily juices, face packs, hair packs & breakfast"
      image="/images/morning-routine-hero.jpg"
      icon={<Apple className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />}
    />

    <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 space-y-12 sm:space-y-16">
      <ListSection
        title="Morning Juices (Pick 1 Daily)"
        icon={<Apple className="w-6 h-6 text-primary-foreground" />}
        items={juices}
        color="bg-primary"
      />
      <ListSection
        title="Face Pack (Weekly)"
        icon={<FlaskConical className="w-6 h-6 text-primary-foreground" />}
        items={facePacks}
        color="bg-accent"
      />
      <ListSection
        title="Hair Pack (Weekly)"
        icon={<Leaf className="w-6 h-6 text-primary-foreground" />}
        items={hairPacks}
        color="bg-day-saturday"
      />
      <ListSection
        title="Breakfast Options"
        icon={<Coffee className="w-6 h-6 text-primary-foreground" />}
        items={breakfasts}
        color="bg-day-tuesday"
      />
    </div>
  </div>
);

export default MorningRoutine;
