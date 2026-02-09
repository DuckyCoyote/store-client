import { Heart, ShoppingCart, Eye } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductGridProps {
  onProductClick: (productId: number) => void;
}

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  badge?: string;
  isNew?: boolean;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Vestido Elegante Negro',
    price: 1299,
    category: 'Vestidos',
    image: 'https://images.unsplash.com/photo-1613005785266-34fc5c738227?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwd29tYW4lMjBibGFjayUyMGNsb3RoaW5nfGVufDF8fHx8MTc2OTcxODY4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    isNew: true,
  },
  {
    id: 2,
    name: 'Conjunto Urbano Premium',
    price: 1599,
    category: 'Hombre',
    image: 'https://images.unsplash.com/photo-1635650804060-bb009bcb2ea5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbWFuJTIwc3RyZWV0d2VhcnxlbnwxfHx8fDE3Njk3MTg2ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    badge: 'EXCLUSIVO',
  },
  {
    id: 3,
    name: 'Outfit Casual Diario',
    price: 899,
    category: 'Casual',
    image: 'https://images.unsplash.com/photo-1619027131391-87eadec6a398?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNhc3VhbCUyMG91dGZpdHxlbnwxfHx8fDE3Njk3MTg2ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 4,
    name: 'Vestido Alta Costura',
    price: 1899,
    originalPrice: 2499,
    category: 'Premium',
    image: 'https://images.unsplash.com/photo-1761164920960-2d776a18998c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZHJlc3MlMjBtb2RlbHxlbnwxfHx8fDE3Njk3MTg2ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    badge: '-24%',
  },
  {
    id: 5,
    name: 'Chamarra de Cuero',
    price: 2199,
    category: 'Chamarras',
    image: 'https://images.unsplash.com/photo-1727518154538-59e7dc479f8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwamFja2V0JTIwbGVhdGhlcnxlbnwxfHx8fDE3Njk3MTg2ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    isNew: true,
  },
  {
    id: 6,
    name: 'Jeans Premium Denim',
    price: 799,
    category: 'Pantalones',
    image: 'https://images.unsplash.com/photo-1602585198422-d795fa9bfd6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW5pbSUyMGplYW5zJTIwZmFzaGlvbnxlbnwxfHx8fDE3Njk3MDI4ODl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 7,
    name: 'Camisa Moderna',
    price: 599,
    category: 'Camisas',
    image: 'https://images.unsplash.com/photo-1760495594970-f2823a1fb194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmVuZHklMjBzaGlydCUyMG1vZGVsfGVufDF8fHx8MTc2OTcxODY4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    badge: 'POPULAR',
  },
  {
    id: 8,
    name: 'Accesorios Premium',
    price: 449,
    originalPrice: 599,
    category: 'Accesorios',
    image: 'https://images.unsplash.com/photo-1769116416641-e714b71851e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYWNjZXNzb3JpZXMlMjBqZXdlbHJ5fGVufDF8fHx8MTc2OTcxODY4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    badge: '-25%',
  },
];

export function ProductGrid({ onProductClick }: ProductGridProps) {
  return (
    <section className="py-16 lg:py-24 bg-black">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-12 border-b border-white/10 pb-6">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-2">COLECCIÓN DESTACADA</h2>
            <p className="text-white/60">Piezas seleccionadas con orgullo nacional</p>
          </div>
          <button className="hidden lg:block text-sm hover:text-white/60 transition-colors underline underline-offset-4">
            VER TODO
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {products.map((product) => (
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
                
                {/* Badges */}
                {product.badge && (
                  <div className="absolute top-3 left-3 bg-white text-black text-xs px-3 py-1 font-semibold">
                    {product.badge}
                  </div>
                )}
                {product.isNew && (
                  <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-sm text-white text-xs px-3 py-1 font-semibold border border-white/20">
                    NUEVO
                  </div>
                )}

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
                  <span className="text-lg font-bold">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-white/40 line-through">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>
                <div className="flex gap-1">
                  <div className="w-4 h-4 bg-white border border-white/20 cursor-pointer hover:scale-110 transition-transform" />
                  <div className="w-4 h-4 bg-zinc-800 border border-white/20 cursor-pointer hover:scale-110 transition-transform" />
                  <div className="w-4 h-4 bg-zinc-600 border border-white/20 cursor-pointer hover:scale-110 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="lg:hidden mt-8 text-center">
          <button className="w-full border border-white/20 px-8 py-4 hover:bg-white hover:text-black transition-all">
            <span className="font-semibold tracking-wide">VER TODA LA COLECCIÓN</span>
          </button>
        </div>
      </div>
    </section>
  );
}