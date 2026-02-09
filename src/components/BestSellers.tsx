import { Heart, ShoppingCart, Eye, TrendingUp, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface BestSellersProps {
  onProductClick: (productId: number) => void;
}

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  sales: number;
  rank: number;
}

const bestSellerProducts: Product[] = [
  {
    id: 1,
    name: 'Vestido Elegante Negro',
    price: 1299,
    category: 'Vestidos',
    image: 'https://images.unsplash.com/photo-1613005785266-34fc5c738227?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwd29tYW4lMjBibGFjayUyMGNsb3RoaW5nfGVufDF8fHx8MTc2OTcxODY4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.9,
    reviews: 234,
    sales: 1456,
    rank: 1,
  },
  {
    id: 2,
    name: 'Conjunto Urbano Premium',
    price: 1599,
    category: 'Hombre',
    image: 'https://images.unsplash.com/photo-1635650804060-bb009bcb2ea5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbWFuJTIwc3RyZWV0d2VhcnxlbnwxfHx8fDE3Njk3MTg2ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.8,
    reviews: 189,
    sales: 1234,
    rank: 2,
  },
  {
    id: 3,
    name: 'Chamarra de Cuero',
    price: 2199,
    category: 'Chamarras',
    image: 'https://images.unsplash.com/photo-1727518154538-59e7dc479f8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwamFja2V0JTIwbGVhdGhlcnxlbnwxfHx8fDE3Njk3MTg2ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.9,
    reviews: 312,
    sales: 1123,
    rank: 3,
  },
  {
    id: 4,
    name: 'Jeans Premium Denim',
    price: 799,
    category: 'Pantalones',
    image: 'https://images.unsplash.com/photo-1602585198422-d795fa9bfd6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW5pbSUyMGplYW5zJTIwZmFzaGlvbnxlbnwxfHx8fDE3Njk3MDI4ODl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.7,
    reviews: 276,
    sales: 987,
    rank: 4,
  },
  {
    id: 5,
    name: 'Accesorios Premium',
    price: 449,
    category: 'Accesorios',
    image: 'https://images.unsplash.com/photo-1769116416641-e714b71851e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYWNjZXNzb3JpZXMlMjBqZXdlbHJ5fGVufDF8fHx8MTc2OTcxODY4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.8,
    reviews: 445,
    sales: 956,
    rank: 5,
  },
  {
    id: 6,
    name: 'Vestido Alta Costura',
    price: 1899,
    category: 'Premium',
    image: 'https://images.unsplash.com/photo-1761164920960-2d776a18998c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZHJlc3MlMjBtb2RlbHxlbnwxfHx8fDE3Njk3MTg2ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 5.0,
    reviews: 156,
    sales: 834,
    rank: 6,
  },
  {
    id: 7,
    name: 'Vestido de Verano',
    price: 899,
    category: 'Vestidos',
    image: 'https://images.unsplash.com/photo-1602303894456-398ce544d90b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHN1bW1lciUyMGRyZXNzfGVufDF8fHx8MTc3MDQ5MTA1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.6,
    reviews: 198,
    sales: 756,
    rank: 7,
  },
  {
    id: 8,
    name: 'Bolso de Mano Elegante',
    price: 1299,
    category: 'Accesorios',
    image: 'https://images.unsplash.com/photo-1559563458-527698bf5295?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYWNjZXNzb3JpZXMlMjBiYWd8ZW58MXx8fHwxNzcwNDU1OTUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.7,
    reviews: 223,
    sales: 689,
    rank: 8,
  },
];

export function BestSellers({ onProductClick }: BestSellersProps) {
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
                <TrendingUp className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold">LO MÁS VENDIDO</h1>
                <p className="text-white/60 mt-1">Los favoritos de nuestra comunidad</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-4">
                <div className="text-2xl font-bold mb-1">8,734</div>
                <div className="text-sm text-white/60">Total Vendidos</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-4">
                <div className="text-2xl font-bold mb-1">4.8★</div>
                <div className="text-sm text-white/60">Rating Promedio</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-4">
                <div className="text-2xl font-bold mb-1">2,033</div>
                <div className="text-sm text-white/60">Reseñas</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-4">
                <div className="text-2xl font-bold mb-1">98%</div>
                <div className="text-sm text-white/60">Satisfacción</div>
              </div>
            </div>
          </div>
        </div>

        {/* Filter/Sort Bar */}
        <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/10">
          <div className="text-white/60">
            <span className="font-semibold text-white">{bestSellerProducts.length}</span> productos más vendidos
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-white/60">Periodo:</span>
            <select className="bg-white/5 border border-white/20 px-4 py-2 text-sm focus:outline-none focus:border-white/40 transition-colors">
              <option value="all">Todo el Tiempo</option>
              <option value="month">Este Mes</option>
              <option value="week">Esta Semana</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {bestSellerProducts.map(product => (
            <div key={product.id} className="group relative">
              {/* Rank Badge */}
              <div className="absolute -top-3 -left-3 z-20 w-12 h-12 bg-white text-black rounded-full flex items-center justify-center font-bold shadow-lg">
                #{product.rank}
              </div>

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
                
                {/* Best Seller Badge */}
                <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-sm text-white text-xs px-3 py-1 font-semibold border border-white/20 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  BESTSELLER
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
                
                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                    <span className="text-sm font-semibold">{product.rating}</span>
                  </div>
                  <span className="text-sm text-white/40">({product.reviews})</span>
                </div>

                {/* Price */}
                <div className="text-lg font-bold">${product.price}</div>

                {/* Sales Badge */}
                <div className="bg-white/5 border border-white/10 px-3 py-1.5 text-xs">
                  <span className="text-white/60">Vendidos: </span>
                  <span className="font-semibold">{product.sales.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Why Best Sellers Section */}
        <div className="mt-16 grid lg:grid-cols-3 gap-6">
          <div className="border border-white/10 bg-white/5 p-6">
            <div className="w-12 h-12 border border-white/20 flex items-center justify-center mb-4">
              <Star className="w-6 h-6" />
            </div>
            <h3 className="font-bold mb-2">Calidad Garantizada</h3>
            <p className="text-sm text-white/60">
              Productos verificados con las mejores calificaciones de nuestros clientes
            </p>
          </div>
          <div className="border border-white/10 bg-white/5 p-6">
            <div className="w-12 h-12 border border-white/20 flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="font-bold mb-2">Tendencias Actuales</h3>
            <p className="text-sm text-white/60">
              Los diseños más buscados y preferidos por la comunidad
            </p>
          </div>
          <div className="border border-white/10 bg-white/5 p-6">
            <div className="w-12 h-12 border border-white/20 flex items-center justify-center mb-4">
              <ShoppingCart className="w-6 h-6" />
            </div>
            <h3 className="font-bold mb-2">Compra Segura</h3>
            <p className="text-sm text-white/60">
              Miles de clientes satisfechos avalan nuestros productos
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
