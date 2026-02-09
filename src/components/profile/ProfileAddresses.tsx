import { MapPin, Plus, Edit2, Trash2, Home, Briefcase } from 'lucide-react';
import { useState } from 'react';

interface Address {
  id: number;
  type: 'home' | 'work' | 'other';
  name: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  isDefault: boolean;
}

const addresses: Address[] = [
  {
    id: 1,
    type: 'home',
    name: 'María González',
    street: 'Av. Insurgentes Sur 1234, Col. Del Valle',
    city: 'Ciudad de México',
    state: 'CDMX',
    zipCode: '03100',
    phone: '+52 55 1234 5678',
    isDefault: true,
  },
  {
    id: 2,
    type: 'work',
    name: 'María González - Oficina',
    street: 'Paseo de la Reforma 505, Col. Cuauhtémoc',
    city: 'Ciudad de México',
    state: 'CDMX',
    zipCode: '06500',
    phone: '+52 55 8765 4321',
    isDefault: false,
  },
];

export function ProfileAddresses() {
  const [showAddForm, setShowAddForm] = useState(false);

  const getTypeIcon = (type: Address['type']) => {
    switch (type) {
      case 'home':
        return <Home className="w-5 h-5" />;
      case 'work':
        return <Briefcase className="w-5 h-5" />;
      default:
        return <MapPin className="w-5 h-5" />;
    }
  };

  const getTypeLabel = (type: Address['type']) => {
    switch (type) {
      case 'home':
        return 'Casa';
      case 'work':
        return 'Trabajo';
      default:
        return 'Otra';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-6 border-b border-white/10">
        <div>
          <h2 className="text-2xl font-bold mb-1">DIRECCIONES</h2>
          <p className="text-white/60">{addresses.length} direcciones guardadas</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 bg-white text-black px-4 py-2 hover:bg-white/90 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">AGREGAR DIRECCIÓN</span>
        </button>
      </div>

      {/* Add Address Form */}
      {showAddForm && (
        <div className="border border-white/10 bg-white/5 p-6 lg:p-8">
          <h3 className="text-xl font-bold mb-6">NUEVA DIRECCIÓN</h3>
          <div className="space-y-4">
            <div className="grid lg:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-white/60 mb-2">Nombre Completo</label>
                <input
                  type="text"
                  className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
                  placeholder="María González"
                />
              </div>
              <div>
                <label className="block text-sm text-white/60 mb-2">Teléfono</label>
                <input
                  type="tel"
                  className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
                  placeholder="+52 55 1234 5678"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-white/60 mb-2">Calle y Número</label>
              <input
                type="text"
                className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
                placeholder="Av. Insurgentes Sur 1234, Col. Del Valle"
              />
            </div>
            <div className="grid lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-white/60 mb-2">Ciudad</label>
                <input
                  type="text"
                  className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
                  placeholder="Ciudad de México"
                />
              </div>
              <div>
                <label className="block text-sm text-white/60 mb-2">Estado</label>
                <select className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors">
                  <option>CDMX</option>
                  <option>Jalisco</option>
                  <option>Nuevo León</option>
                  <option>Puebla</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-white/60 mb-2">Código Postal</label>
                <input
                  type="text"
                  className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
                  placeholder="03100"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-white/60 mb-2">Tipo de Dirección</label>
              <div className="flex gap-3">
                <button className="flex-1 py-3 border border-white/20 hover:bg-white hover:text-black transition-colors">
                  Casa
                </button>
                <button className="flex-1 py-3 border border-white/20 hover:bg-white hover:text-black transition-colors">
                  Trabajo
                </button>
                <button className="flex-1 py-3 border border-white/20 hover:bg-white hover:text-black transition-colors">
                  Otra
                </button>
              </div>
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4" />
              <span className="text-sm">Establecer como dirección predeterminada</span>
            </label>
            <div className="flex gap-3 pt-4">
              <button className="bg-white text-black px-6 py-3 font-semibold hover:bg-white/90 transition-colors">
                GUARDAR DIRECCIÓN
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

      {/* Addresses List */}
      <div className="grid lg:grid-cols-2 gap-6">
        {addresses.map((address) => (
          <div
            key={address.id}
            className="border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition-colors relative"
          >
            {/* Default Badge */}
            {address.isDefault && (
              <div className="absolute top-4 right-4 bg-white text-black text-xs px-3 py-1 font-semibold">
                PREDETERMINADA
              </div>
            )}

            {/* Type Icon */}
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 border border-white/20">
                {getTypeIcon(address.type)}
              </div>
              <div>
                <div className="font-semibold">{getTypeLabel(address.type)}</div>
                <div className="text-sm text-white/60">{address.name}</div>
              </div>
            </div>

            {/* Address Details */}
            <div className="space-y-2 mb-6 text-sm text-white/80">
              <p>{address.street}</p>
              <p>{address.city}, {address.state}</p>
              <p>C.P. {address.zipCode}</p>
              <p className="text-white/60">{address.phone}</p>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-white/20 hover:bg-white/5 transition-colors text-sm">
                <Edit2 className="w-4 h-4" />
                <span>EDITAR</span>
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-white/20 hover:bg-red-500/20 hover:border-red-500/30 transition-colors text-sm">
                <Trash2 className="w-4 h-4" />
                <span>ELIMINAR</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
