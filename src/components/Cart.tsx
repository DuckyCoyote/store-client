import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

interface CartProps {
  onClose: () => void;
}

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
}

export function Cart({ onClose }: CartProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      name: 'Vestido Elegante Negro',
      price: 1299,
      image: 'https://images.unsplash.com/photo-1613005785266-34fc5c738227?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwd29tYW4lMjBibGFjayUyMGNsb3RoaW5nfGVufDF8fHx8MTc2OTcxODY4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      size: 'M',
      color: 'Negro',
      quantity: 1,
    },
    {
      id: 2,
      name: 'Chamarra de Cuero',
      price: 2199,
      image: 'https://images.unsplash.com/photo-1727518154538-59e7dc479f8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwamFja2V0JTIwbGVhdGhlcnxlbnwxfHx8fDE3Njk3MTg2ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      size: 'L',
      color: 'Café',
      quantity: 1,
    },
  ]);

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(items =>
      items.map(item => (item.id === id ? { ...item, quantity: newQuantity } : item))
    );
  };

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= 800 ? 0 : 150;
  const total = subtotal + shipping;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-end">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      {/* Cart Panel */}
      <div className="relative w-full max-w-md h-full bg-black border-l border-white/10 flex flex-col animate-in slide-in-from-right">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-6 h-6" />
            <h2 className="text-xl font-bold">MI CARRITO</h2>
            <span className="bg-white text-black text-sm px-2 py-1 rounded-full">
              {cartItems.length}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/5 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-white/20" />
              <p className="text-white/60">Tu carrito está vacío</p>
            </div>
          ) : (
            cartItems.map(item => (
              <div key={item.id} className="flex gap-4 pb-6 border-b border-white/10">
                {/* Image */}
                <div className="w-24 h-32 border border-white/10 flex-shrink-0">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col">
                  <h3 className="font-medium mb-1">{item.name}</h3>
                  <div className="text-sm text-white/60 space-y-1">
                    <p>Talla: {item.size}</p>
                    <p>Color: {item.color}</p>
                  </div>
                  <div className="mt-auto">
                    <p className="text-lg font-bold">${item.price}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-1 hover:bg-white/5 rounded transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-white/60" />
                  </button>

                  <div className="flex items-center gap-2 border border-white/20">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2 hover:bg-white/5 transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 hover:bg-white/5 transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-white/10 p-6 space-y-4 bg-zinc-950">
            {/* Shipping notice */}
            {shipping > 0 && (
              <div className="bg-white/5 border border-white/10 p-3 text-sm">
                <p className="text-white/80">
                  Agrega <span className="font-bold">${800 - subtotal}</span> más para envío gratis
                </p>
                <div className="w-full bg-white/10 h-1 mt-2 rounded-full overflow-hidden">
                  <div
                    className="bg-white h-full transition-all"
                    style={{ width: `${(subtotal / 800) * 100}%` }}
                  />
                </div>
              </div>
            )}

            {/* Totals */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-white/60">Subtotal</span>
                <span>${subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Envío</span>
                <span>{shipping === 0 ? 'GRATIS' : `$${shipping}`}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-white/10 text-lg font-bold">
                <span>Total</span>
                <span>${total}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button className="w-full bg-white text-black py-4 font-bold hover:bg-white/90 transition-colors">
              PROCEDER AL PAGO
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
