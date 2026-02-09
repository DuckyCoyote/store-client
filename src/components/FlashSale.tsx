import { useState, useEffect } from 'react';
import { Heart, ShoppingCart, Eye, Zap, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface FlashSaleProps {
  onProductClick: (productId: number) => void;
}

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  category: string;
  image: string;
  stock: number;
  sold: number;
  discount: number;
}

const flashSaleProducts: Product[] = [
  {
    id: 1,
    name: 'Vestido Elegante Negro',
    price: 1299,
    originalPrice: 2199,
    category: 'Vestidos',
    image: 'https://images.unsplash.com/photo-1613005785266-34fc5c738227?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwd29tYW4lMjBibGFjayUyMGNsb3RoaW5nfGVufDF8fHx8MTc2OTcxODY4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 50,
    sold: 38,
    discount: 41,
  },
  {
    id: 2,
    name: 'Conjunto Urbano Premium',
    price: 1599,
    originalPrice: 2499,
    category: 'Hombre',
    image: 'https://images.unsplash.com/photo-1635650804060-bb009bcb2ea5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbWFuJTIwc3RyZWV0d2VhcnxlbnwxfHx8fDE3Njk3MTg2ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 30,
    sold: 22,
    discount: 36,
  },
  {
    id: 3,
    name: 'Chamarra de Cuero',
    price: 2199,
    originalPrice: 3499,
    category: 'Chamarras',
    image: 'https://images.unsplash.com/photo-1727518154538-59e7dc479f8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwamFja2V0JTIwbGVhdGhlcnxlbnwxfHx8fDE3Njk3MTg2ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 40,
    sold: 35,
    discount: 37,
  },
  {
    id: 4,
    name: 'Jeans Premium Denim',
    price: 799,
    originalPrice: 1299,
    category: 'Pantalones',
    image: 'https://images.unsplash.com/photo-1602585198422-d795fa9bfd6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW5pbSUyMGplYW5zJTIwZmFzaGlvbnxlbnwxfHx8fDE3Njk3MDI4ODl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 60,
    sold: 52,
    discount: 38,
  },
  {
    id: 5,
    name: 'Accesorios Premium',
    price: 449,
    originalPrice: 799,
    category: 'Accesorios',
    image: 'https://images.unsplash.com/photo-1769116416641-e714b71851e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYWNjZXNzb3JpZXMlMjBqZXdlbHJ5fGVufDF8fHx8MTc2OTcxODY4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 80,
    sold: 65,
    discount: 44,
  },
  {
    id: 6,
    name: 'Vestido Alta Costura',
    price: 1899,
    originalPrice: 2999,
    category: 'Premium',
    image: 'https://images.unsplash.com/photo-1761164920960-2d776a18998c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZHJlc3MlMjBtb2RlbHxlbnwxfHx8fDE3Njk3MTg2ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 25,
    sold: 18,
    discount: 37,
  },
  {
    id: 7,
    name: 'Vestido de Verano',
    price: 899,
    originalPrice: 1499,
    category: 'Vestidos',
    image: 'https://images.unsplash.com/photo-1602303894456-398ce544d90b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHN1bW1lciUyMGRyZXNzfGVufDF8fHx8MTc3MDQ5MTA1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 45,
    sold: 40,
    discount: 40,
  },
  {
    id: 8,
    name: 'Bolso de Mano Elegante',
    price: 1299,
    originalPrice: 1999,
    category: 'Accesorios',
    image: 'https://images.unsplash.com/photo-1559563458-527698bf5295?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYWNjZXNzb3JpZXMlMjBiYWd8ZW58MXx8fHwxNzcwNDU1OTUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 35,
    sold: 28,
    discount: 35,
  },
];

export function FlashSale({ onProductClick }: FlashSaleProps) {
  const [timeLeft, setTimeLeft] = useState({
    hours: 5,
    minutes: 23,
    seconds: 45,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { hours: prev.hours, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen py-12 lg:py-20">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="relative mb-12 p-8 lg:p-12 border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-white text-black">
                <Zap className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold">FLASH SALE</h1>
                <p className="text-white/60 mt-1">Ofertas por tiempo limitado</p>
              </div>
            </div>

            {/* Countdown Timer */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-white/60">
                <Clock className="w-5 h-5" />
                <span className="text-sm">Termina en:</span>
              </div>
              <div className="flex gap-3">
                <div className="text-center bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-3 min-w-[70px]">
                  <div className="text-2xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</div>
                  <div className="text-xs text-white/60">HORAS</div>
                </div>
                <div className="text-center bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-3 min-w-[70px]">
                  <div className="text-2xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</div>
                  <div className="text-xs text-white/60">MIN</div>
                </div>
                <div className="text-center bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-3 min-w-[70px]">
                  <div className="text-2xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</div>
                  <div className="text-xs text-white/60">SEG</div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-white/10">
              <div>
                <div className="text-2xl font-bold">Hasta 44%</div>
                <div className="text-sm text-white/60">Descuento</div>
              </div>
              <div>
                <div className="text-2xl font-bold">280+</div>
                <div className="text-sm text-white/60">Vendidos</div>
              </div>
              <div>
                <div className="text-2xl font-bold">5h 23m</div>
                <div className="text-sm text-white/60">Restante</div>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {flashSaleProducts.map(product => {
            const soldPercentage = (product.sold / product.stock) * 100;
            
            return (
              <div key={product.id} className="group relative">
                {/* Image Container */}
                <button
                  onClick={() => onProductClick(product.id)}
                  className="relative w-full aspect-3/4 overflow-hidden border border-white/10 mb-4 bg-zinc-900"
                >
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Discount Badge */}
                  <div className="absolute top-3 left-3 bg-red-600 text-white text-xs px-3 py-1 font-semibold">
                    -{product.discount}%
                  </div>

                  {/* Flash Sale Badge */}
                  <div className="absolute top-3 right-3 bg-white text-black text-xs px-3 py-1 font-semibold flex items-center gap-1">
                    <Zap className="w-3 h-3" />
                    FLASH
                  </div>

                  {/* Hover Actions */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <button className="p-3 bg-white text-black hover:bg-white/90 transition-colors">
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                    <button className="p-3 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors border border-white/20">
                      <Heart className="w-5 h-5" />
                    </button>
                    <button className="p-3 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors border border-white/20">
                      <Eye className="w-5 h-5" />
                    </button>
                  </div>
                </button>

                {/* Product Info */}
                <div className="space-y-2">
                  <div className="text-xs text-white/40 tracking-widest">{product.category}</div>
                  <h3 className="font-medium group-hover:text-white/70 transition-colors line-clamp-1">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-red-400">${product.price}</span>
                    <span className="text-sm text-white/40 line-through">
                      ${product.originalPrice}
                    </span>
                  </div>

                  {/* Stock Progress */}
                  <div className="pt-2">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-white/60">Vendidos: {product.sold}/{product.stock}</span>
                      <span className="text-white/60">{Math.round(soldPercentage)}%</span>
                    </div>
                    <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-linear-to-r from-red-500 to-red-600 h-full transition-all"
                        style={{ width: `${soldPercentage}%` }}
                      />
                    </div>
                    {soldPercentage > 80 && (
                      <div className="text-xs text-red-400 mt-1 font-semibold">
                        ¡Últimas unidades!
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center p-8 border border-white/10 bg-white/5">
          <h3 className="text-2xl font-bold mb-4">¿Te perdiste las ofertas?</h3>
          <p className="text-white/60 mb-6">
            Suscríbete para recibir notificaciones de nuestras próximas Flash Sales
          </p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Tu correo electrónico"
              className="flex-1 bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
            />
            <button className="bg-white text-black px-6 py-3 font-semibold hover:bg-white/90 transition-colors whitespace-nowrap">
              SUSCRIBIRSE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
