import { ShoppingCart, Apple, Carrot, Package } from "lucide-react";

const fruits = [
  "Pomegranate", "Watermelon", "Lemon", "Banana", "Amla",
  "Blackberries", "Avocados", "Jackfruit", "Guava/Blueberry", "Apple/Strawberry",
];

const vegetables = [
  "Carrot/Cucumber", "Beetroot", "Beans", "Capsicum", "Broccoli",
  "Spinach", "Lettuce", "Cabbage", "Tomato", "Mint", "Sweet Corn",
];

const others = [
  "Chicken", "Eggs", "Wheat Bread", "Peanut Butter", "Black Channa",
  "White Channa", "Green Moong", "Green Peas", "Curd", "Milk", "Raw Peanuts",
];

const juicesList = [
  "Carrot Juice", "Beetroot Juice", "Amla Juice", "Watermelon Juice",
  "Pomegranate Juice", "Dry Fruits Juice", "Banana Shake", "Cucumber Juice",
];

interface CategoryProps {
  title: string;
  icon: React.ReactNode;
  items: string[];
  badgeColor: string;
}

const CategoryCard = ({ title, icon, items, badgeColor }: CategoryProps) => (
  <div className="gym-card p-4 sm:p-6">
    <div className="flex items-center gap-3 mb-4">
      {icon}
      <h2 className="font-heading text-lg sm:text-xl text-foreground">{title}</h2>
    </div>
    <div className="flex flex-wrap gap-2">
      {items.map((item, i) => (
        <span
          key={i}
          className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium border ${badgeColor}`}
        >
          {item}
        </span>
      ))}
    </div>
  </div>
);

const Grocery = () => (
  <div className="min-h-screen bg-background">
    {/* Hero image */}
    <div className="relative h-40 sm:h-52 overflow-hidden">
      <img src="/images/grocery-hero.jpg" alt="Grocery List" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6">
        <div className="flex items-center gap-2">
          <ShoppingCart className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
          <h1 className="font-heading text-2xl sm:text-4xl gym-gradient-text">Grocery List</h1>
        </div>
        <p className="text-muted-foreground text-xs sm:text-sm mt-1">Weekly shopping essentials</p>
      </div>
    </div>

    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 space-y-6 sm:space-y-8">
      <div className="grid gap-6 sm:grid-cols-2">
        <CategoryCard
          title="Fruits"
          icon={<Apple className="w-5 h-5 text-primary" />}
          items={fruits}
          badgeColor="bg-primary/10 text-primary border-primary/20"
        />
        <CategoryCard
          title="Vegetables"
          icon={<Carrot className="w-5 h-5 text-day-saturday" />}
          items={vegetables}
          badgeColor="bg-day-saturday/10 text-day-saturday border-day-saturday/20"
        />
        <CategoryCard
          title="Others"
          icon={<Package className="w-5 h-5 text-accent" />}
          items={others}
          badgeColor="bg-accent/10 text-accent border-accent/20"
        />
        <CategoryCard
          title="Juices to Make"
          icon={<Apple className="w-5 h-5 text-day-tuesday" />}
          items={juicesList}
          badgeColor="bg-day-tuesday/10 text-day-tuesday border-day-tuesday/20"
        />
      </div>
    </div>
  </div>
);

export default Grocery;
