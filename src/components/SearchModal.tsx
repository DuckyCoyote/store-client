import { useState, useEffect } from 'react';
import { X, Search, TrendingUp, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface SearchModalProps {
  onClose: () => void;
  onProductClick: (productId: number) => void;
}

interface SearchProduct {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
}

const allProducts: SearchProduct[] = [
  {
    id: 1,
    name: 'Vestido Elegante Negro',
    price: 1299,
    category: 'Vestidos',
    image: 'https://images.unsplash.com/photo-1613005785266-34fc5c738227?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwd29tYW4lMjBibGFjayUyMGNsb3RoaW5nfGVufDF8fHx8MTc2OTcxODY4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 2,
    name: 'Conjunto Urbano Premium',
    price: 1599,
    category: 'Hombre',
    image: 'https://images.unsplash.com/photo-1635650804060-bb009bcb2ea5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbWFuJTIwc3RyZWV0d2VhcnxlbnwxfHx8fDE3Njk3MTg2ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 3,
    name: 'Chamarra de Cuero',
    price: 2199,
    category: 'Chamarras',
    image: 'https://images.unsplash.com/photo-1727518154538-59e7dc479f8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwamFja2V0JTIwbGVhdGhlcnxlbnwxfHx8fDE3Njk3MTg2ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 4,
    name: 'Jeans Premium Denim',
    price: 799,
    category: 'Pantalones',
    image: 'https://images.unsplash.com/photo-1602585198422-d795fa9bfd6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW5pbSUyMGplYW5zJTIwZmFzaGlvbnxlbnwxfHx8fDE3Njk3MDI4ODl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 5,
    name: 'Accesorios Premium',
    price: 449,
    category: 'Accesorios',
    image: 'https://images.unsplash.com/photo-1769116416641-e714b71851e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYWNjZXNzb3JpZXMlMjBqZXdlbHJ5fGVufDF8fHx8MTc2OTcxODY4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 6,
    name: 'Vestido Alta Costura',
    price: 1899,
    category: 'Premium',
    image: 'https://images.unsplash.com/photo-1761164920960-2d776a18998c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZHJlc3MlMjBtb2RlbHxlbnwxfHx8fDE3Njk3MTg2ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 7,
    name: 'Bolso de Mano Elegante',
    price: 1299,
    category: 'Accesorios',
    image: 'https://images.unsplash.com/photo-1559563458-527698bf5295?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYWNjZXNzb3JpZXMlMjBiYWd8ZW58MXx8fHwxNzcwNDU1OTUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 8,
    name: 'Vestido de Verano',
    price: 899,
    category: 'Vestidos',
    image: 'https://images.unsplash.com/photo-1602303894456-398ce544d90b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHN1bW1lciUyMGRyZXNzfGVufDF8fHx8MTc3MDQ5MTA1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
];

const trendingSearches = [
  'Vestidos negros',
  'Chamarras de cuero',
  'Jeans premium',
  'Accesorios artesanales',
  'Trajes formales',
];

const recentSearches = [
  'Vestido elegante',
  'Chamarra',
  'Accesorios',
];

export function SearchModal({ onClose, onProductClick }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState<SearchProduct[]>([]);

  useEffect(() => {
    if (searchQuery.trim()) {
      const filtered = allProducts.filter(
        product =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredProducts(filtered);
    } else {
      setFilteredProducts([]);
    }
  }, [searchQuery]);

  const handleProductClick = (productId: number) => {
    onProductClick(productId);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={onClose} />

      {/* Search Panel */}
      <div className="relative w-full max-w-3xl mx-4 bg-black border border-white/10 animate-in fade-in slide-in-from-top-4">
        {/* Search Input */}
        <div className="flex items-center gap-4 p-6 border-b border-white/10">
          <Search className="w-6 h-6 text-white/40" />
          <input
            type="text"
            placeholder="Buscar productos, categorías..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
            className="flex-1 bg-transparent text-lg outline-none placeholder:text-white/40"
          />
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Results or Suggestions */}
        <div className="max-h-[500px] overflow-y-auto">
          {searchQuery.trim() ? (
            // Search Results
            <div className="p-6">
              {filteredProducts.length > 0 ? (
                <>
                  <div className="text-sm text-white/60 mb-4">
                    {filteredProducts.length} {filteredProducts.length === 1 ? 'resultado' : 'resultados'}
                  </div>
                  <div className="space-y-3">
                    {filteredProducts.map(product => (
                      <button
                        key={product.id}
                        onClick={() => handleProductClick(product.id)}
                        className="w-full flex items-center gap-4 p-3 hover:bg-white/5 transition-colors border border-transparent hover:border-white/10 text-left"
                      >
                        <div className="w-16 h-20 border border-white/10 flex-shrink-0">
                          <ImageWithFallback
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium mb-1">{product.name}</h4>
                          <p className="text-sm text-white/60">{product.category}</p>
                        </div>
                        <div className="font-bold">${product.price}</div>
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="text-center py-12">
                  <Search className="w-16 h-16 mx-auto mb-4 text-white/20" />
                  <p className="text-white/60">No se encontraron resultados</p>
                  <p className="text-sm text-white/40 mt-2">
                    Intenta con otros términos de búsqueda
                  </p>
                </div>
              )}
            </div>
          ) : (
            // Suggestions
            <div className="p-6 space-y-6">
              {/* Trending Searches */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5" />
                  <h3 className="font-semibold">BÚSQUEDAS POPULARES</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {trendingSearches.map((search, index) => (
                    <button
                      key={index}
                      onClick={() => setSearchQuery(search)}
                      className="px-4 py-2 border border-white/20 text-sm hover:bg-white hover:text-black transition-colors"
                    >
                      {search}
                    </button>
                  ))}
                </div>
              </div>

              {/* Recent Searches */}
              <div className="pt-6 border-t border-white/10">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5" />
                  <h3 className="font-semibold">BÚSQUEDAS RECIENTES</h3>
                </div>
                <div className="space-y-2">
                  {recentSearches.map((search, index) => (
                    <button
                      key={index}
                      onClick={() => setSearchQuery(search)}
                      className="w-full flex items-center justify-between p-3 hover:bg-white/5 transition-colors text-left"
                    >
                      <span className="text-white/80">{search}</span>
                      <span className="text-white/40">→</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Categories */}
              <div className="pt-6 border-t border-white/10">
                <h3 className="font-semibold mb-4">CATEGORÍAS RÁPIDAS</h3>
                <div className="grid grid-cols-2 gap-3">
                  {['Vestidos', 'Camisas', 'Pantalones', 'Accesorios', 'Calzado', 'Chamarras'].map(
                    (category, index) => (
                      <button
                        key={index}
                        onClick={() => setSearchQuery(category)}
                        className="p-4 border border-white/10 hover:bg-white/5 transition-colors text-left"
                      >
                        <span className="text-sm font-medium">{category}</span>
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
