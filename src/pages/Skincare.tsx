import { Sparkles, Scissors } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const faceCare = [
  { name: "Daily Two Times Face Wash", image: "/images/skincare/face-wash.png" },
  { name: "Daily Serum and Sunscreen", image: "/images/skincare/serum-sunscreen.png" },
  { name: "Face Steam", image: "/images/skincare/face-steam.png" },
  { name: "Face Pack (Curd + Coffee Powder + Multani Powder)", image: "/images/skincare/face-pack.png" },
  { name: "Face Detan (Monthly)", image: "/images/skincare/face-detan.png" },
  { name: "G-Juice Daily", image: "/images/skincare/g-juice.png" },
  { name: "Apply Moisturizer", image: "/images/skincare/moisturizer.png" },
];

const hairCare = [
  { name: "Hair Wash (Two Days Once)", image: "/images/skincare/hair-wash.png" },
  { name: "Weekly Oil Bath (Coconut)", image: "/images/skincare/oil-bath.png" },
  { name: "Hair Spray Before Hair Wash", image: "/images/skincare/hair-spray.png" },
  { name: "Hair Serum After Hair Wash", image: "/images/skincare/hair-serum.png" },
  { name: "Hair Massage (Monthly)", image: "/images/skincare/hair-massage.png" },
  { name: "Apply Conditioner", image: "/images/skincare/conditioner.png" },
];

interface RoutineItem {
  name: string;
  image: string;
}

interface RoutineCardProps {
  title: string;
  icon: React.ReactNode;
  items: RoutineItem[];
  gradient: string;
}

const RoutineCard = ({ title, icon, items, gradient }: RoutineCardProps) => (
  <div className="space-y-4 sm:space-y-6">
    {/* Section header */}
    <div className={`gym-card overflow-hidden`}>
      <div className={`px-5 py-4 ${gradient} relative overflow-hidden`}>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
          style={{ backgroundSize: '200% 100%', animation: 'shimmer 6s linear infinite' }}
        />
        <div className="relative flex items-center gap-3">
          {icon}
          <h2 className="font-heading text-xl sm:text-2xl text-primary-foreground tracking-wide">{title}</h2>
        </div>
      </div>
    </div>

    {/* Image grid */}
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 stagger-children">
      {items.map((item, i) => (
        <div
          key={i}
          className="gym-card gradient-border group"
        >
          {/* Image */}
          <div className="relative overflow-hidden rounded-t-xl bg-secondary/30">
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              className="w-full h-36 sm:h-44 object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-card via-card/50 to-transparent" />
            {/* Number badge */}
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

          {/* Name */}
          <div className="p-3 sm:p-4">
            <h4 className="font-heading text-xs sm:text-sm font-semibold text-foreground tracking-wide leading-tight">
              {item.name}
            </h4>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Skincare = () => (
  <div className="min-h-screen bg-background page-enter">
    <PageHero
      title="Skin & Hair Care"
      subtitle="Daily & weekly grooming routine"
      image="/images/skincare-hero.jpg"
      icon={<Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />}
    />

    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12 space-y-8 sm:space-y-12">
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
