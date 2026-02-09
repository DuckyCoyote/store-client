import { useState } from 'react';
import { Filter, X, ChevronDown, Heart, ShoppingCart, Eye, SlidersHorizontal } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  size: string[];
  color: string[];
  image: string;
  badge?: string;
  isNew?: boolean;
}

interface MensCatalogProps {
  onProductClick?: (productId: number) => void;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Traje Formal Ejecutivo',
    price: 3499,
    category: 'Trajes',
    size: ['S', 'M', 'L', 'XL'],
    color: ['Negro', 'Azul Marino', 'Gris'],
    image: 'https://images.unsplash.com/photo-1675383094408-5ba5f3e185f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBzdWl0JTIwZm9ybWFsJTIwd2VhcnxlbnwxfHx8fDE3Njk3MjA4MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    badge: 'PREMIUM',
  },
  {
    id: 2,
    name: 'Camisa Casual Denim',
    price: 899,
    category: 'Camisas',
    size: ['S', 'M', 'L', 'XL', 'XXL'],
    color: ['Azul', 'Blanco', 'Negro'],
    image: 'https://images.unsplash.com/photo-1713816302861-1ff8d4b09fad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBjYXN1YWwlMjBzaGlydCUyMGplYW5zfGVufDF8fHx8MTc2OTYzNTEyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    isNew: true,
  },
  {
    id: 3,
    name: 'Hoodie Streetwear',
    price: 1299,
    originalPrice: 1599,
    category: 'Sudaderas',
    size: ['M', 'L', 'XL'],
    color: ['Negro', 'Gris', 'Beige'],
    image: 'https://images.unsplash.com/photo-1628157588553-5eeea00af15c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBob29kaWUlMjBzdHJlZXR3ZWFyfGVufDF8fHx8MTc2OTY3NzMwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    badge: '-19%',
  },
  {
    id: 4,
    name: 'Blazer Elegante',
    price: 2499,
    category: 'Sacos',
    size: ['S', 'M', 'L', 'XL'],
    color: ['Negro', 'Azul Marino', 'Café'],
    image: 'https://images.unsplash.com/photo-1637641185564-9edb317d6f65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBibGF6ZXIlMjBqYWNrZXR8ZW58MXx8fHwxNzY5NzIwODE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 5,
    name: 'Polo Deportivo',
    price: 699,
    category: 'Polos',
    size: ['S', 'M', 'L', 'XL', 'XXL'],
    color: ['Blanco', 'Negro', 'Azul', 'Verde'],
    image: 'https://images.unsplash.com/photo-1653694053345-b22f94c95bcf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBwb2xvJTIwc2hpcnQlMjBzdHlsZXxlbnwxfHx8fDE3Njk3MjA4MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    isNew: true,
  },
  {
    id: 6,
    name: 'Botas de Cuero',
    price: 1899,
    category: 'Calzado',
    size: ['25', '26', '27', '28', '29'],
    color: ['Café', 'Negro'],
    image: 'https://images.unsplash.com/photo-1610302594503-d334103e09ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBsZWF0aGVyJTIwYm9vdHMlMjBmYXNoaW9ufGVufDF8fHx8MTc2OTcyMDgxN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 7,
    name: 'Conjunto Urbano Premium',
    price: 1599,
    category: 'Conjuntos',
    size: ['M', 'L', 'XL'],
    color: ['Negro', 'Beige'],
    image: 'https://images.unsplash.com/photo-1635650804060-bb009bcb2ea5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbWFuJTIwc3RyZWV0d2VhcnxlbnwxfHx8fDE3Njk3MTg2ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    badge: 'EXCLUSIVO',
  },
  {
    id: 8,
    name: 'Chamarra de Cuero',
    price: 2199,
    originalPrice: 2799,
    category: 'Chamarras',
    size: ['M', 'L', 'XL'],
    color: ['Negro', 'Café'],
    image: 'https://images.unsplash.com/photo-1727518154538-59e7dc479f8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwamFja2V0JTIwbGVhdGhlcnxlbnwxfHx8fDE3Njk3MTg2ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    badge: '-21%',
  },
];

export function MensCatalog({ onProductClick }: MensCatalogProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [sortBy, setSortBy] = useState('featured');

  const categories = ['Trajes', 'Camisas', 'Sudaderas', 'Sacos', 'Polos', 'Calzado', 'Conjuntos', 'Chamarras'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const colors = ['Negro', 'Blanco', 'Azul', 'Gris', 'Café', 'Beige', 'Verde', 'Azul Marino'];

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const toggleSize = (size: string) => {
    setSelectedSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const toggleColor = (color: string) => {
    setSelectedColors(prev =>
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setPriceRange([0, 5000]);
  };

  const filteredProducts = products.filter(product => {
    if (selectedCategories.length && !selectedCategories.includes(product.category)) return false;
    if (selectedSizes.length && !product.size.some(s => selectedSizes.includes(s))) return false;
    if (selectedColors.length && !product.color.some(c => selectedColors.includes(c))) return false;
    if (product.price < priceRange[0] || product.price > priceRange[1]) return false;
    return true;
  });

  const activeFiltersCount = selectedCategories.length + selectedSizes.length + selectedColors.length;

  return (
    <div className="py-12 lg:py-20">
      <div className="container mx-auto px-4">
        {/* Hero Banner */}
        <div className="relative mb-12 border border-white/10 overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-r from-black via-black/80 to-transparent z-10" />
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1635650804060-bb009bcb2ea5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbWFuJTIwc3RyZWV0d2VhcnxlbnwxfHx8fDE3Njk3MTg2ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Men's Collection"
            className="w-full h-[300px] object-cover"
          />
          <div className="absolute inset-0 flex items-center z-20">
            <div className="px-8 lg:px-16">
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                <span className="block">COLECCIÓN</span>
                <span className="block text-white/60">HOMBRE</span>
              </h1>
              <p className="text-lg text-white/70 max-w-md">
                Diseños exclusivos hecho por artesanos mexicanos
              </p>
            </div>
          </div>
        </div>

        {/* Filters & Products */}
        <div className="flex gap-8">
          {/* Mobile Filter Button */}
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="lg:hidden fixed bottom-6 right-6 z-40 bg-white text-black px-6 py-4 rounded-full shadow-2xl flex items-center gap-2 font-semibold"
          >
            <SlidersHorizontal className="w-5 h-5" />
            FILTROS
            {activeFiltersCount > 0 && (
              <span className="bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </button>

          {/* Sidebar Filters */}
          <div className={`
            lg:w-72 shrink-0
            ${isFilterOpen ? 'fixed inset-0 z-50 lg:relative' : 'hidden lg:block'}
          `}>
            {isFilterOpen && (
              <div className="absolute inset-0 bg-black/80 backdrop-blur-sm lg:hidden" onClick={() => setIsFilterOpen(false)} />
            )}
            
            <div className={`
              relative lg:sticky lg:top-24 h-full lg:h-auto
              bg-black border border-white/10 overflow-y-auto
              ${isFilterOpen ? 'w-80 ml-auto' : ''}
            `}>
              {/* Filter Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10 lg:border-b-0">
                <div className="flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  <h3 className="font-bold">FILTROS</h3>
                  {activeFiltersCount > 0 && (
                    <span className="bg-white text-black text-xs px-2 py-0.5 rounded-full">
                      {activeFiltersCount}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="lg:hidden p-2 hover:bg-white/5 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Clear Filters */}
                {activeFiltersCount > 0 && (
                  <button
                    onClick={clearFilters}
                    className="w-full text-sm text-white/60 hover:text-white transition-colors underline"
                  >
                    Limpiar Filtros
                  </button>
                )}

                {/* Category Filter */}
                <div>
                  <h4 className="font-semibold mb-3 text-sm tracking-wide">CATEGORÍA</h4>
                  <div className="space-y-2">
                    {categories.map(category => (
                      <label key={category} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(category)}
                          onChange={() => toggleCategory(category)}
                          className="w-4 h-4 bg-white/5 border border-white/20 checked:bg-white checked:border-white"
                        />
                        <span className="text-sm text-white/70 group-hover:text-white transition-colors">
                          {category}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="pt-6 border-t border-white/10">
                  <h4 className="font-semibold mb-3 text-sm tracking-wide">PRECIO</h4>
                  <div className="space-y-3">
                    <input
                      type="range"
                      min="0"
                      max="5000"
                      step="100"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full"
                    />
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-white/60">Hasta:</span>
                      <span className="font-semibold">${priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                {/* Size Filter */}
                <div className="pt-6 border-t border-white/10">
                  <h4 className="font-semibold mb-3 text-sm tracking-wide">TALLA</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => toggleSize(size)}
                        className={`
                          py-2 text-sm border transition-colors
                          ${selectedSizes.includes(size)
                            ? 'bg-white text-black border-white'
                            : 'border-white/20 hover:border-white/40'
                          }
                        `}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Filter */}
                <div className="pt-6 border-t border-white/10">
                  <h4 className="font-semibold mb-3 text-sm tracking-wide">COLOR</h4>
                  <div className="space-y-2">
                    {colors.map(color => (
                      <label key={color} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={selectedColors.includes(color)}
                          onChange={() => toggleColor(color)}
                          className="w-4 h-4 bg-white/5 border border-white/20 checked:bg-white checked:border-white"
                        />
                        <span className="text-sm text-white/70 group-hover:text-white transition-colors">
                          {color}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Apply Button (Mobile) */}
              {isFilterOpen && (
                <div className="lg:hidden p-6 border-t border-white/10 bg-zinc-950">
                  <button
                    onClick={() => setIsFilterOpen(false)}
                    className="w-full bg-white text-black py-3 font-semibold"
                  >
                    APLICAR FILTROS
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
              <div className="text-white/60">
                <span className="font-semibold text-white">{filteredProducts.length}</span> productos
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-white/60">Ordenar por:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-white/5 border border-white/20 px-4 py-2 text-sm focus:outline-none focus:border-white/40 transition-colors"
                >
                  <option value="featured">Destacados</option>
                  <option value="price-low">Precio: Menor a Mayor</option>
                  <option value="price-high">Precio: Mayor a Menor</option>
                  <option value="newest">Más Recientes</option>
                </select>
              </div>
            </div>

            {/* Products */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12 border border-white/10 bg-white/5">
                <Filter className="w-16 h-16 mx-auto mb-4 text-white/20" />
                <p className="text-white/60 mb-2">No se encontraron productos</p>
                <button
                  onClick={clearFilters}
                  className="text-sm underline hover:text-white/80 transition-colors"
                >
                  Limpiar filtros
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {filteredProducts.map(product => (
                  <div key={product.id} className="group relative">
                    {/* Image Container */}
                    <div className="relative aspect-3/4 overflow-hidden border border-white/10 mb-4 bg-zinc-900">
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
                        <button
                          className="p-3 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors border border-white/20"
                          onClick={() => onProductClick?.(product.id)}
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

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
                        {product.color.slice(0, 3).map((color, idx) => (
                          <div
                            key={idx}
                            className="w-4 h-4 bg-white/20 border border-white/20 cursor-pointer hover:scale-110 transition-transform"
                            title={color}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Load More */}
            {filteredProducts.length > 0 && (
              <div className="mt-12 text-center">
                <button className="border border-white/20 px-8 py-4 hover:bg-white hover:text-black transition-all">
                  <span className="font-semibold tracking-wide">CARGAR MÁS PRODUCTOS</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
