import { Bell, Package, Tag, TrendingUp, Heart, Settings as SettingsIcon, X } from 'lucide-react';

interface Notification {
  id: number;
  type: 'order' | 'promotion' | 'product' | 'account';
  title: string;
  message: string;
  date: string;
  read: boolean;
  icon: any;
}

const notifications: Notification[] = [
  {
    id: 1,
    type: 'order',
    title: 'Pedido enviado',
    message: 'Tu pedido #ORD-2026-001 ha sido enviado y llegará en 2-3 días hábiles.',
    date: '26 Ene 2026',
    read: false,
    icon: Package,
  },
  {
    id: 2,
    type: 'promotion',
    title: 'Flash Sale activo',
    message: 'Nueva Flash Sale con hasta 44% de descuento. ¡Solo por 24 horas!',
    date: '25 Ene 2026',
    read: false,
    icon: Tag,
  },
  {
    id: 3,
    type: 'product',
    title: 'Producto de vuelta en stock',
    message: 'El "Vestido Alta Costura" que guardaste en favoritos ya está disponible.',
    date: '24 Ene 2026',
    read: true,
    icon: Heart,
  },
  {
    id: 4,
    type: 'order',
    title: 'Pedido entregado',
    message: 'Tu pedido #ORD-2026-002 ha sido entregado exitosamente.',
    date: '20 Ene 2026',
    read: true,
    icon: Package,
  },
  {
    id: 5,
    type: 'product',
    title: 'Nuevos productos',
    message: 'Descubre la nueva colección de primavera con diseños exclusivos.',
    date: '18 Ene 2026',
    read: true,
    icon: TrendingUp,
  },
];

export function ProfileNotifications() {
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-6 border-b border-white/10">
        <div>
          <h2 className="text-2xl font-bold mb-1">NOTIFICACIONES</h2>
          <p className="text-white/60">
            {unreadCount > 0 ? `${unreadCount} no leídas` : 'No tienes notificaciones nuevas'}
          </p>
        </div>
        <button className="border border-white/20 px-4 py-2 hover:bg-white/5 transition-colors text-sm">
          MARCAR TODAS COMO LEÍDAS
        </button>
      </div>

      {/* Notification Preferences */}
      <div className="border border-white/10 bg-white/5 p-6 lg:p-8">
        <h3 className="text-xl font-bold mb-6">PREFERENCIAS DE NOTIFICACIÓN</h3>
        <div className="space-y-4">
          <label className="flex items-center justify-between cursor-pointer p-4 border border-white/10 hover:bg-white/5 transition-colors">
            <div>
              <div className="font-semibold mb-1">Actualizaciones de pedidos</div>
              <div className="text-sm text-white/60">
                Recibe notificaciones sobre el estado de tus pedidos
              </div>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </label>

          <label className="flex items-center justify-between cursor-pointer p-4 border border-white/10 hover:bg-white/5 transition-colors">
            <div>
              <div className="font-semibold mb-1">Ofertas y promociones</div>
              <div className="text-sm text-white/60">
                Entérate de descuentos especiales y flash sales
              </div>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </label>

          <label className="flex items-center justify-between cursor-pointer p-4 border border-white/10 hover:bg-white/5 transition-colors">
            <div>
              <div className="font-semibold mb-1">Productos favoritos</div>
              <div className="text-sm text-white/60">
                Avisos cuando productos de tu lista estén en oferta o disponibles
              </div>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </label>

          <label className="flex items-center justify-between cursor-pointer p-4 border border-white/10 hover:bg-white/5 transition-colors">
            <div>
              <div className="font-semibold mb-1">Nuevos productos</div>
              <div className="text-sm text-white/60">
                Recibe noticias sobre nuevas colecciones y productos
              </div>
            </div>
            <input type="checkbox" className="w-5 h-5" />
          </label>

          <label className="flex items-center justify-between cursor-pointer p-4 border border-white/10 hover:bg-white/5 transition-colors">
            <div>
              <div className="font-semibold mb-1">Newsletter semanal</div>
              <div className="text-sm text-white/60">
                Resumen semanal con lo mejor de RAÍZ NACIONAL
              </div>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </label>
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {notifications.map((notification) => {
          const Icon = notification.icon;
          return (
            <div
              key={notification.id}
              className={`border border-white/10 p-4 hover:bg-white/5 transition-colors ${
                !notification.read ? 'bg-white/5' : 'bg-transparent'
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`p-3 border border-white/20 flex-shrink-0 ${
                  !notification.read ? 'bg-white/10' : 'bg-white/5'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <h4 className="font-semibold mb-1">{notification.title}</h4>
                      <p className="text-sm text-white/70">{notification.message}</p>
                    </div>
                    <button className="p-1 hover:bg-white/5 rounded transition-colors flex-shrink-0">
                      <X className="w-4 h-4 text-white/40" />
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-white/40">{notification.date}</span>
                    {!notification.read && (
                      <span className="text-xs bg-white text-black px-2 py-0.5 font-semibold">
                        NUEVO
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Email Notification Settings */}
      <div className="border border-white/10 bg-white/5 p-6 lg:p-8">
        <h3 className="text-xl font-bold mb-6">NOTIFICACIONES POR EMAIL</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-white/60 mb-2">Email de notificaciones</label>
            <input
              type="email"
              defaultValue="maria.gonzalez@email.com"
              className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
            />
          </div>
          <div className="text-sm text-white/60">
            Puedes cambiar el email donde recibes las notificaciones. Este debe ser diferente a tu email de cuenta.
          </div>
          <button className="bg-white text-black px-6 py-3 font-semibold hover:bg-white/90 transition-colors">
            GUARDAR PREFERENCIAS
          </button>
        </div>
      </div>
    </div>
  );
}
