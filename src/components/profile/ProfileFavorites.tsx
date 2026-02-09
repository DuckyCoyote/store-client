import { Heart, ShoppingCart, Trash2, Eye, Star } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface FavoriteItem {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
}

const favorites: FavoriteItem[] = [
  {
    id: 1,
    name: 'Vestido Elegante Negro',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1613005785266-34fc5c738227?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwd29tYW4lMjBibGFjayUyMGNsb3RoaW5nfGVufDF8fHx8MTc2OTcxODY4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Vestidos',
    rating: 4.9,
    reviews: 234,
    inStock: true,
  },
  {
    id: 2,
    name: 'Conjunto Urbano Premium',
    price: 1599,
    image: 'https://images.unsplash.com/photo-1635650804060-bb009bcb2ea5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbWFuJTIwc3RyZWV0d2VhcnxlbnwxfHx8fDE3Njk3MTg2ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Hombre',
    rating: 4.8,
    reviews: 189,
    inStock: true,
  },
  {
    id: 3,
    name: 'Chamarra de Cuero',
    price: 2199,
    originalPrice: 2799,
    image: 'https://images.unsplash.com/photo-1727518154538-59e7dc479f8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwamFja2V0JTIwbGVhdGhlcnxlbnwxfHx8fDE3Njk3MTg2ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Chamarras',
    rating: 4.9,
    reviews: 312,
    inStock: true,
  },
  {
    id: 4,
    name: 'Vestido Alta Costura',
    price: 1899,
    originalPrice: 2499,
    image: 'https://images.unsplash.com/photo-1761164920960-2d776a18998c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZHJlc3MlMjBtb2RlbHxlbnwxfHx8fDE3Njk3MTg2ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Premium',
    rating: 5.0,
    reviews: 156,
    inStock: false,
  },
  {
    id: 5,
    name: 'Jeans Premium Denim',
    price: 799,
    image: 'https://images.unsplash.com/photo-1602585198422-d795fa9bfd6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW5pbSUyMGplYW5zJTIwZmFzaGlvbnxlbnwxfHx8fDE3Njk3MDI4ODl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Pantalones',
    rating: 4.7,
    reviews: 276,
    inStock: true,
  },
  {
    id: 6,
    name: 'Accesorios Premium',
    price: 449,
    originalPrice: 599,
    image: 'https://images.unsplash.com/photo-1769116416641-e714b71851e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYWNjZXNzb3JpZXMlMjBqZXdlbHJ5fGVufDF8fHx8MTc2OTcxODY4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Accesorios',
    rating: 4.8,
    reviews: 445,
    inStock: true,
  },
];

export function ProfileFavorites() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-6 border-b border-white/10">
        <div>
          <h2 className="text-2xl font-bold mb-1">MIS FAVORITOS</h2>
          <p className="text-white/60">{favorites.length} productos guardados</p>
        </div>
        <button className="border border-white/20 px-4 py-2 hover:bg-white/5 transition-colors text-sm">
          LIMPIAR TODO
        </button>
      </div>

      {/* Favorites Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {favorites.map((item) => (
          <div key={item.id} className="group relative border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
            {/* Image */}
            <div className="relative aspect-3/4 overflow-hidden border-b border-white/10">
              <ImageWithFallback
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              
              {/* Stock Status */}
              {!item.inStock && (
                <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
                  <span className="text-sm font-semibold border border-white/20 px-4 py-2">
                    AGOTADO
                  </span>
                </div>
              )}

              {/* Discount Badge */}
              {item.originalPrice && (
                <div className="absolute top-3 right-3 bg-white text-black text-xs px-3 py-1 font-semibold">
                  -{Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}%
                </div>
              )}

              {/* Remove Favorite */}
              <button className="absolute top-3 left-3 p-2 bg-black/80 backdrop-blur-sm border border-white/20 hover:bg-red-500/20 hover:border-red-500/30 transition-colors">
                <Heart className="w-4 h-4 fill-white" />
              </button>

              {/* Quick Actions */}
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 bg-white text-black py-2 hover:bg-white/90 transition-colors text-sm">
                  <Eye className="w-4 h-4" />
                  <span>VER</span>
                </button>
                {item.inStock && (
                  <button className="flex-1 flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 py-2 hover:bg-white/20 transition-colors text-sm">
                    <ShoppingCart className="w-4 h-4" />
                    <span>AGREGAR</span>
                  </button>
                )}
              </div>
            </div>

            {/* Product Info */}
            <div className="p-4 space-y-2">
              <div className="text-xs text-white/40 tracking-widest">{item.category}</div>
              <h3 className="font-medium line-clamp-2">{item.name}</h3>
              
              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                  <span className="text-sm font-semibold">{item.rating}</span>
                </div>
                <span className="text-sm text-white/40">({item.reviews})</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold">${item.price}</span>
                {item.originalPrice && (
                  <span className="text-sm text-white/40 line-through">
                    ${item.originalPrice}
                  </span>
                )}
              </div>

              {/* Stock Status Text */}
              <div className="text-sm">
                {item.inStock ? (
                  <span className="text-green-400">● En stock</span>
                ) : (
                  <span className="text-red-400">● Agotado</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State (Hidden when there are items) */}
      {favorites.length === 0 && (
        <div className="text-center py-12 border border-white/10 bg-white/5">
          <Heart className="w-16 h-16 mx-auto mb-4 text-white/20" />
          <p className="text-white/60 mb-2">No tienes productos favoritos</p>
          <p className="text-sm text-white/40 mb-6">
            Explora nuestra colección y guarda tus productos favoritos
          </p>
          <button className="bg-white text-black px-6 py-3 font-semibold hover:bg-white/90 transition-colors">
            EXPLORAR PRODUCTOS
          </button>
        </div>
      )}
    </div>
  );
}
