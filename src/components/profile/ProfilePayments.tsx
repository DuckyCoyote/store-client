import { CreditCard, Plus, Edit2, Trash2, Shield } from 'lucide-react';
import { useState } from 'react';

interface PaymentMethod {
  id: number;
  type: 'visa' | 'mastercard' | 'amex';
  cardNumber: string;
  holderName: string;
  expiryDate: string;
  isDefault: boolean;
}

const paymentMethods: PaymentMethod[] = [
  {
    id: 1,
    type: 'visa',
    cardNumber: '•••• 4532',
    holderName: 'María González',
    expiryDate: '12/25',
    isDefault: true,
  },
  {
    id: 2,
    type: 'mastercard',
    cardNumber: '•••• 8765',
    holderName: 'María González',
    expiryDate: '08/26',
    isDefault: false,
  },
];

export function ProfilePayments() {
  const [showAddForm, setShowAddForm] = useState(false);

  const getCardBrand = (type: PaymentMethod['type']) => {
    return type.toUpperCase();
  };

  const getCardColor = (type: PaymentMethod['type']) => {
    switch (type) {
      case 'visa':
        return 'from-blue-600/20 to-blue-900/20 border-blue-500/30';
      case 'mastercard':
        return 'from-orange-600/20 to-red-900/20 border-orange-500/30';
      case 'amex':
        return 'from-green-600/20 to-teal-900/20 border-green-500/30';
      default:
        return 'from-white/10 to-white/5 border-white/20';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-6 border-b border-white/10">
        <div>
          <h2 className="text-2xl font-bold mb-1">MÉTODOS DE PAGO</h2>
          <p className="text-white/60">{paymentMethods.length} tarjetas guardadas</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 bg-white text-black px-4 py-2 hover:bg-white/90 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">AGREGAR TARJETA</span>
        </button>
      </div>

      {/* Security Notice */}
      <div className="bg-white/5 border border-white/10 p-4 flex items-start gap-3">
        <Shield className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
        <div className="text-sm">
          <div className="font-semibold mb-1">Tus datos están seguros</div>
          <div className="text-white/60">
            Toda la información de pago está encriptada y protegida con los más altos estándares de seguridad.
          </div>
        </div>
      </div>

      {/* Add Card Form */}
      {showAddForm && (
        <div className="border border-white/10 bg-white/5 p-6 lg:p-8">
          <h3 className="text-xl font-bold mb-6">NUEVA TARJETA</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-white/60 mb-2">Número de Tarjeta</label>
              <input
                type="text"
                className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
                placeholder="1234 5678 9012 3456"
                maxLength={19}
              />
            </div>
            <div>
              <label className="block text-sm text-white/60 mb-2">Nombre en la Tarjeta</label>
              <input
                type="text"
                className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
                placeholder="MARÍA GONZÁLEZ"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-white/60 mb-2">Fecha de Vencimiento</label>
                <input
                  type="text"
                  className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
                  placeholder="MM/AA"
                  maxLength={5}
                />
              </div>
              <div>
                <label className="block text-sm text-white/60 mb-2">CVV</label>
                <input
                  type="text"
                  className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
                  placeholder="123"
                  maxLength={3}
                />
              </div>
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4" />
              <span className="text-sm">Establecer como método de pago predeterminado</span>
            </label>
            <div className="flex gap-3 pt-4">
              <button className="bg-white text-black px-6 py-3 font-semibold hover:bg-white/90 transition-colors">
                GUARDAR TARJETA
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="border border-white/20 px-6 py-3 hover:bg-white/5 transition-colors"
              >
                CANCELAR
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Methods List */}
      <div className="grid lg:grid-cols-2 gap-6">
        {paymentMethods.map((method) => (
          <div
            key={method.id}
            className={`relative p-6 bg-gradient-to-br ${getCardColor(method.type)} border overflow-hidden`}
          >
            {/* Decorative circles */}
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/5 rounded-full" />
            <div className="absolute -right-4 top-12 w-20 h-20 bg-white/5 rounded-full" />

            {/* Default Badge */}
            {method.isDefault && (
              <div className="absolute top-4 right-4 bg-white text-black text-xs px-3 py-1 font-semibold">
                PREDETERMINADA
              </div>
            )}

            {/* Card Content */}
            <div className="relative space-y-6">
              {/* Card Brand */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-6 h-6" />
                  <span className="font-bold text-sm">{getCardBrand(method.type)}</span>
                </div>
              </div>

              {/* Card Number */}
              <div className="font-mono text-xl tracking-wider">
                {method.cardNumber}
              </div>

              {/* Card Details */}
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-xs text-white/60 mb-1">TITULAR</div>
                  <div className="text-sm font-semibold">{method.holderName}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-white/60 mb-1">VENCE</div>
                  <div className="text-sm font-semibold">{method.expiryDate}</div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 mt-6 pt-6 border-t border-white/10">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 transition-colors text-sm">
                <Edit2 className="w-4 h-4" />
                <span>EDITAR</span>
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-white/10 hover:bg-red-500/20 transition-colors text-sm">
                <Trash2 className="w-4 h-4" />
                <span>ELIMINAR</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Alternative Payment Methods */}
      <div className="border border-white/10 bg-white/5 p-6 lg:p-8">
        <h3 className="text-xl font-bold mb-6">OTROS MÉTODOS DE PAGO</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <button className="p-4 border border-white/10 hover:bg-white/5 transition-colors text-left">
            <div className="font-semibold mb-1">PayPal</div>
            <div className="text-sm text-white/60">Paga de forma segura con tu cuenta PayPal</div>
          </button>
          <button className="p-4 border border-white/10 hover:bg-white/5 transition-colors text-left">
            <div className="font-semibold mb-1">Transferencia Bancaria</div>
            <div className="text-sm text-white/60">Realiza el pago mediante transferencia</div>
          </button>
          <button className="p-4 border border-white/10 hover:bg-white/5 transition-colors text-left">
            <div className="font-semibold mb-1">Efectivo en OXXO</div>
            <div className="text-sm text-white/60">Genera un código para pagar en tiendas OXXO</div>
          </button>
          <button className="p-4 border border-white/10 hover:bg-white/5 transition-colors text-left">
            <div className="font-semibold mb-1">Mercado Pago</div>
            <div className="text-sm text-white/60">Usa tu cuenta de Mercado Pago</div>
          </button>
        </div>
      </div>
    </div>
  );
}
