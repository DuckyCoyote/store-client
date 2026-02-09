import { X, Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

interface FavoritesProps {
  onClose: () => void;
}

interface FavoriteItem {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  inStock: boolean;
}

export function Favorites({ onClose }: FavoritesProps) {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([
    {
      id: 1,
      name: 'Vestido Alta Costura',
      price: 1899,
      originalPrice: 2499,
      image: 'https://images.unsplash.com/photo-1761164920960-2d776a18998c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZHJlc3MlMjBtb2RlbHxlbnwxfHx8fDE3Njk3MTg2ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Vestidos',
      inStock: true,
    },
    {
      id: 2,
      name: 'Conjunto Urbano Premium',
      price: 1599,
      image: 'https://images.unsplash.com/photo-1635650804060-bb009bcb2ea5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbWFuJTIwc3RyZWV0d2VhcnxlbnwxfHx8fDE3Njk3MTg2ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Hombre',
      inStock: true,
    },
    {
      id: 3,
      name: 'Accesorios Premium',
      price: 449,
      originalPrice: 599,
      image: 'https://images.unsplash.com/photo-1769116416641-e714b71851e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYWNjZXNzb3JpZXMlMjBqZXdlbHJ5fGVufDF8fHx8MTc2OTcxODY4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Accesorios',
      inStock: false,
    },
  ]);

  const removeFromFavorites = (id: number) => {
    setFavorites(favorites.filter(item => item.id !== id));
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-end">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      {/* Favorites Panel */}
      <div className="relative w-full max-w-md h-full bg-black border-l border-white/10 flex flex-col animate-in slide-in-from-right">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <Heart className="w-6 h-6 fill-white" />
            <h2 className="text-xl font-bold">MIS FAVORITOS</h2>
            <span className="bg-white text-black text-sm px-2 py-1 rounded-full">
              {favorites.length}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/5 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Favorites Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {favorites.length === 0 ? (
            <div className="text-center py-12">
              <Heart className="w-16 h-16 mx-auto mb-4 text-white/20" />
              <p className="text-white/60 mb-2">No tienes favoritos aún</p>
              <p className="text-sm text-white/40">
                Agrega productos para verlos aquí
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {favorites.map(item => (
                <div key={item.id} className="group relative">
                  <div className="flex gap-4 pb-6 border-b border-white/10">
                    {/* Image */}
                    <div className="relative w-32 h-40 border border-white/10 flex-shrink-0">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      {!item.inStock && (
                        <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
                          <span className="text-xs font-semibold border border-white/20 px-3 py-1">
                            AGOTADO
                          </span>
                        </div>
                      )}
                      {item.originalPrice && (
                        <div className="absolute top-2 right-2 bg-white text-black text-xs px-2 py-1 font-semibold">
                          -{Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}%
                        </div>
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col">
                      <div className="text-xs text-white/40 tracking-widest mb-1">
                        {item.category}
                      </div>
                      <h3 className="font-medium mb-2">{item.name}</h3>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-lg font-bold">${item.price}</span>
                        {item.originalPrice && (
                          <span className="text-sm text-white/40 line-through">
                            ${item.originalPrice}
                          </span>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="mt-auto space-y-2">
                        <button
                          disabled={!item.inStock}
                          className={`w-full flex items-center justify-center gap-2 px-4 py-2 text-sm transition-colors ${
                            item.inStock
                              ? 'bg-white text-black hover:bg-white/90'
                              : 'bg-white/10 text-white/40 cursor-not-allowed'
                          }`}
                        >
                          <ShoppingCart className="w-4 h-4" />
                          <span className="font-semibold">
                            {item.inStock ? 'AGREGAR AL CARRITO' : 'AGOTADO'}
                          </span>
                        </button>
                        <button
                          onClick={() => removeFromFavorites(item.id)}
                          className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm border border-white/20 hover:bg-white/5 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>ELIMINAR</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {favorites.length > 0 && (
          <div className="border-t border-white/10 p-6 space-y-3 bg-zinc-950">
            <button className="w-full bg-white text-black py-4 font-bold hover:bg-white/90 transition-colors">
              AGREGAR TODO AL CARRITO
            </button>
            <button
              onClick={onClose}
              className="w-full border border-white/20 py-3 text-sm hover:bg-white/5 transition-colors"
            >
              CONTINUAR COMPRANDO
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
