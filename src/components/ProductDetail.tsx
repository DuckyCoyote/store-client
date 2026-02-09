import { useState } from 'react';
import { Heart, Share2, Star, Truck, Shield, RefreshCw, ChevronLeft, Plus, Minus } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductDetailProps {
  productId: number;
  onBack: () => void;
}

interface Review {
  id: number;
  author: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

const productDetails = {
  1: {
    id: 1,
    name: 'Vestido Elegante Negro',
    price: 1299,
    originalPrice: 2199,
    category: 'Vestidos',
    description: 'Elegante vestido negro confeccionado con materiales premium de origen nacional. Diseño versátil perfecto para eventos formales o casuales elegantes. Corte favorecedor que realza la silueta.',
    images: [
      'https://images.unsplash.com/photo-1613005785266-34fc5c738227?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwd29tYW4lMjBibGFjayUyMGNsb3RoaW5nfGVufDF8fHx8MTc2OTcxODY4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1759090988109-2ed7abd1eefc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGVsZWdhbnQlMjBkcmVzcyUyMGJsYWNrfGVufDF8fHx8MTc3MDUxMDAzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1761164920960-2d776a18998c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZHJlc3MlMjBtb2RlbHxlbnwxfHx8fDE3Njk3MTg2ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Negro', code: '#000000' },
      { name: 'Azul Marino', code: '#1e3a8a' },
      { name: 'Vino', code: '#7f1d1d' },
    ],
    features: [
      'Confeccionado en México',
      'Tela premium de alta calidad',
      'Corte entallado',
      'Cierre lateral invisible',
      'Forro interior',
      'Lavable a máquina',
    ],
    rating: 4.9,
    reviews: 234,
    stock: 15,
  },
};

const reviews: Review[] = [
  {
    id: 1,
    author: 'María G.',
    rating: 5,
    date: '15 Ene 2026',
    comment: 'Increíble calidad! El vestido es tal como se ve en las fotos. La tela es de primera y el corte es muy favorecedor. Totalmente recomendado.',
    verified: true,
  },
  {
    id: 2,
    author: 'Laura S.',
    rating: 5,
    date: '10 Ene 2026',
    comment: 'Me encantó! Pedí talla M y me quedó perfecto. El envío fue rápido y el empaque muy cuidado. Definitivamente volveré a comprar.',
    verified: true,
  },
  {
    id: 3,
    author: 'Ana P.',
    rating: 4,
    date: '05 Ene 2026',
    comment: 'Muy bonito vestido, la calidad es excelente. Le di 4 estrellas porque tardó un poco más de lo esperado en llegar, pero vale la pena la espera.',
    verified: true,
  },
  {
    id: 4,
    author: 'Carmen R.',
    rating: 5,
    date: '28 Dic 2025',
    comment: 'Espectacular! Lo usé en una boda y recibí muchísimos cumplidos. La tela se siente premium y el diseño es elegante sin ser ostentoso.',
    verified: true,
  },
];

export function ProductDetail({ productId, onBack }: ProductDetailProps) {
  const product = productDetails[productId as keyof typeof productDetails] || productDetails[1];
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showAllReviews, setShowAllReviews] = useState(false);

  const displayedReviews = showAllReviews ? reviews : reviews.slice(0, 3);

  return (
    <div className="min-h-screen py-12 lg:py-20">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 mb-8 hover:text-white/60 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Volver</span>
        </button>

        {/* Product Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-3/4 border border-white/10 overflow-hidden bg-zinc-900">
              <ImageWithFallback
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Thumbnail Images */}
            <div className="grid grid-cols-3 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-3/4 border overflow-hidden transition-all ${
                    selectedImage === index
                      ? 'border-white'
                      : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <ImageWithFallback
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="text-sm text-white/60 mb-2 tracking-widest">{product.category}</div>
              <h1 className="text-3xl lg:text-4xl font-bold mb-4">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(product.rating)
                            ? 'fill-yellow-500 text-yellow-500'
                            : 'text-white/20'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-semibold">{product.rating}</span>
                </div>
                <span className="text-white/60">({product.reviews} reseñas)</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold">${product.price}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-white/40 line-through">
                      ${product.originalPrice}
                    </span>
                    <span className="bg-red-600 text-white text-sm px-3 py-1 font-semibold">
                      -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                    </span>
                  </>
                )}
              </div>

              {/* Stock */}
              <div className="text-sm text-white/60">
                {product.stock > 10 ? (
                  <span className="text-green-400">● En stock</span>
                ) : (
                  <span className="text-orange-400">● Solo {product.stock} disponibles</span>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="pt-6 border-t border-white/10">
              <p className="text-white/80 leading-relaxed">{product.description}</p>
            </div>

            {/* Color Selection */}
            <div className="pt-6 border-t border-white/10">
              <h3 className="font-semibold mb-3">COLOR</h3>
              <div className="flex gap-3">
                {product.colors.map((color, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedColor(index)}
                    className={`relative border-2 transition-all ${
                      selectedColor === index ? 'border-white' : 'border-white/20'
                    }`}
                  >
                    <div
                      className="w-12 h-12"
                      style={{ backgroundColor: color.code }}
                    />
                    {selectedColor === index && (
                      <div className="absolute inset-0 border-2 border-white scale-110" />
                    )}
                  </button>
                ))}
              </div>
              <div className="mt-2 text-sm text-white/60">
                {product.colors[selectedColor].name}
              </div>
            </div>

            {/* Size Selection */}
            <div className="pt-6 border-t border-white/10">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">TALLA</h3>
                <button className="text-sm underline hover:text-white/60 transition-colors">
                  Guía de tallas
                </button>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 border transition-all ${
                      selectedSize === size
                        ? 'bg-white text-black border-white'
                        : 'border-white/20 hover:border-white/40'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="pt-6 border-t border-white/10">
              <h3 className="font-semibold mb-3">CANTIDAD</h3>
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-white/20">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-white/5 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-6 font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="p-3 hover:bg-white/5 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-sm text-white/60">Máximo: {product.stock}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-6 border-t border-white/10 space-y-3">
              <button className="w-full bg-white text-black py-4 font-bold hover:bg-white/90 transition-colors">
                AGREGAR AL CARRITO
              </button>
              <div className="grid grid-cols-2 gap-3">
                <button className="flex items-center justify-center gap-2 border border-white/20 py-3 hover:bg-white/5 transition-colors">
                  <Heart className="w-5 h-5" />
                  <span>FAVORITOS</span>
                </button>
                <button className="flex items-center justify-center gap-2 border border-white/20 py-3 hover:bg-white/5 transition-colors">
                  <Share2 className="w-5 h-5" />
                  <span>COMPARTIR</span>
                </button>
              </div>
            </div>

            {/* Features */}
            <div className="pt-6 border-t border-white/10 space-y-3">
              <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 text-white/60 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold mb-1">Envío Gratis</div>
                  <div className="text-sm text-white/60">En compras mayores a $800</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <RefreshCw className="w-5 h-5 text-white/60 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold mb-1">Devoluciones</div>
                  <div className="text-sm text-white/60">30 días para cambios y devoluciones</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-white/60 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold mb-1">Compra Protegida</div>
                  <div className="text-sm text-white/60">Pago 100% seguro</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="border border-white/10 mb-16">
          <div className="p-6 lg:p-8">
            <h2 className="text-2xl font-bold mb-6">CARACTERÍSTICAS</h2>
            <div className="grid lg:grid-cols-2 gap-x-12 gap-y-3">
              {product.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-white" />
                  <span className="text-white/80">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="border border-white/10 bg-white/5">
          <div className="p-6 lg:p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold mb-2">RESEÑAS</h2>
                <p className="text-white/60">{product.reviews} opiniones verificadas</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2 justify-end mb-1">
                  <Star className="w-6 h-6 fill-yellow-500 text-yellow-500" />
                  <span className="text-3xl font-bold">{product.rating}</span>
                </div>
                <div className="text-sm text-white/60">de 5.0</div>
              </div>
            </div>

            {/* Reviews List */}
            <div className="space-y-6">
              {displayedReviews.map((review) => (
                <div key={review.id} className="pb-6 border-b border-white/10 last:border-0">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold">{review.author}</span>
                        {review.verified && (
                          <span className="text-xs bg-green-500/20 border border-green-500/30 text-green-300 px-2 py-0.5">
                            Verificado
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating
                                  ? 'fill-yellow-500 text-yellow-500'
                                  : 'text-white/20'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-white/60">{review.date}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-white/80">{review.comment}</p>
                </div>
              ))}
            </div>

            {/* Show More Button */}
            {reviews.length > 3 && (
              <div className="mt-6 text-center">
                <button
                  onClick={() => setShowAllReviews(!showAllReviews)}
                  className="border border-white/20 px-8 py-3 hover:bg-white/5 transition-colors"
                >
                  {showAllReviews ? 'VER MENOS' : `VER TODAS LAS RESEÑAS (${reviews.length})`}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
