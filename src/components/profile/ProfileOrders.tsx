import { Package, Truck, CheckCircle, XCircle, Clock, Eye } from 'lucide-react';
import { useState } from 'react';

interface Order {
  id: string;
  date: string;
  status: 'processing' | 'shipped' | 'delivered' | 'cancelled';
  total: number;
  items: number;
  trackingNumber?: string;
  estimatedDelivery?: string;
}

const orders: Order[] = [
  {
    id: 'ORD-2026-001',
    date: '25 Ene 2026',
    status: 'shipped',
    total: 3498,
    items: 3,
    trackingNumber: 'TRK123456789',
    estimatedDelivery: '28 Ene 2026',
  },
  {
    id: 'ORD-2026-002',
    date: '15 Ene 2026',
    status: 'delivered',
    total: 1299,
    items: 1,
  },
  {
    id: 'ORD-2026-003',
    date: '08 Ene 2026',
    status: 'delivered',
    total: 2199,
    items: 2,
  },
  {
    id: 'ORD-2025-045',
    date: '28 Dic 2025',
    status: 'delivered',
    total: 899,
    items: 1,
  },
  {
    id: 'ORD-2025-044',
    date: '20 Dic 2025',
    status: 'processing',
    total: 1599,
    items: 2,
    estimatedDelivery: '15 Feb 2026',
  },
  {
    id: 'ORD-2025-043',
    date: '15 Dic 2025',
    status: 'cancelled',
    total: 799,
    items: 1,
  },
];

const statusConfig = {
  processing: {
    icon: Clock,
    label: 'En Proceso',
    color: 'bg-blue-500/20 border-blue-500/30 text-blue-300',
  },
  shipped: {
    icon: Truck,
    label: 'En Tránsito',
    color: 'bg-purple-500/20 border-purple-500/30 text-purple-300',
  },
  delivered: {
    icon: CheckCircle,
    label: 'Entregado',
    color: 'bg-green-500/20 border-green-500/30 text-green-300',
  },
  cancelled: {
    icon: XCircle,
    label: 'Cancelado',
    color: 'bg-red-500/20 border-red-500/30 text-red-300',
  },
};

export function ProfileOrders() {
  const [filterStatus, setFilterStatus] = useState<'all' | Order['status']>('all');

  const filteredOrders = filterStatus === 'all' 
    ? orders 
    : orders.filter(order => order.status === filterStatus);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <h2 className="text-2xl font-bold mb-1">MIS PEDIDOS</h2>
          <p className="text-white/60">{orders.length} pedidos realizados</p>
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value as any)}
          className="bg-white/5 border border-white/20 px-4 py-2 text-sm focus:outline-none focus:border-white/40 transition-colors"
        >
          <option value="all">Todos</option>
          <option value="processing">En Proceso</option>
          <option value="shipped">En Tránsito</option>
          <option value="delivered">Entregados</option>
          <option value="cancelled">Cancelados</option>
        </select>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-12 border border-white/10 bg-white/5">
            <Package className="w-16 h-16 mx-auto mb-4 text-white/20" />
            <p className="text-white/60">No se encontraron pedidos</p>
          </div>
        ) : (
          filteredOrders.map((order) => {
            const StatusIcon = statusConfig[order.status].icon;
            return (
              <div
                key={order.id}
                className="border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition-colors"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 border border-white/20 bg-white/5">
                      <Package className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold mb-1">{order.id}</div>
                      <div className="text-sm text-white/60">
                        {order.date} • {order.items} {order.items === 1 ? 'artículo' : 'artículos'}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className={`flex items-center gap-2 px-3 py-1.5 border text-xs ${statusConfig[order.status].color}`}>
                      <StatusIcon className="w-4 h-4" />
                      <span>{statusConfig[order.status].label}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">${order.total}</div>
                    </div>
                  </div>
                </div>

                {/* Tracking Info */}
                {order.trackingNumber && (
                  <div className="bg-white/5 border border-white/10 p-4 mb-4">
                    <div className="grid sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-white/60 mb-1">Número de Rastreo</div>
                        <div className="font-mono">{order.trackingNumber}</div>
                      </div>
                      {order.estimatedDelivery && (
                        <div>
                          <div className="text-white/60 mb-1">Entrega Estimada</div>
                          <div>{order.estimatedDelivery}</div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 border border-white/20 hover:bg-white/5 transition-colors text-sm">
                    <Eye className="w-4 h-4" />
                    <span>VER DETALLES</span>
                  </button>
                  {order.status === 'delivered' && (
                    <button className="px-4 py-2 border border-white/20 hover:bg-white/5 transition-colors text-sm">
                      VOLVER A COMPRAR
                    </button>
                  )}
                  {order.status === 'shipped' && (
                    <button className="px-4 py-2 border border-white/20 hover:bg-white/5 transition-colors text-sm">
                      RASTREAR PEDIDO
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
