import { TrendingUp, Sparkles, Heart, Zap } from 'lucide-react';

interface CategoryBannerProps {
  onNavigate: (view: 'bestsellers' | 'home' | 'flashsale') => void;
}

export function CategoryBanner({ onNavigate }: CategoryBannerProps) {
  const categories = [
    { icon: TrendingUp, label: 'LO MÁS VENDIDO', color: 'from-white/20 to-white/5', view: 'bestsellers' as const },
    { icon: Sparkles, label: 'ARTESANAL', color: 'from-white/20 to-white/5', view: 'home' as const },
    { icon: Heart, label: 'FAVORITOS', color: 'from-white/20 to-white/5', view: 'home' as const },
    { icon: Zap, label: 'FLASH SALE', color: 'from-white/20 to-white/5', view: 'flashsale' as const },
  ];

  return (
    <section className="py-8 border-y border-white/10 bg-gradient-to-b from-white/5 to-transparent">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <button
                key={index}
                onClick={() => onNavigate(category.view)}
                className={`relative p-6 border border-white/20 hover:border-white/40 transition-all group overflow-hidden`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
                <div className="relative flex flex-col items-center gap-3">
                  <Icon className="w-6 h-6 group-hover:scale-110 transition-transform" />
                  <span className="text-xs tracking-widest font-semibold">{category.label}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}