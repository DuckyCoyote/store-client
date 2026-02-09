import { useState } from 'react';
import { User, MapPin, Package, Heart, Settings, LogOut, CreditCard, Bell, Shield } from 'lucide-react';
import { ProfileOrders } from './profile/ProfileOrders';
import { ProfileAddresses } from './profile/ProfileAddresses';
import { ProfilePayments } from './profile/ProfilePayments';
import { ProfileFavorites } from './profile/ProfileFavorites';
import { ProfileNotifications } from './profile/ProfileNotifications';
import { ProfileSettings } from './profile/ProfileSettings';
import { ProfileAccount } from './profile/ProfileAccount';

type ProfileSection = 'account' | 'orders' | 'addresses' | 'payments' | 'favorites' | 'notifications' | 'settings';

export function Profile() {
  const [currentSection, setCurrentSection] = useState<ProfileSection>('account');

  const menuItems = [
    { id: 'account' as const, icon: User, label: 'Mi Cuenta' },
    { id: 'orders' as const, icon: Package, label: 'Mis Pedidos' },
    { id: 'addresses' as const, icon: MapPin, label: 'Direcciones' },
    { id: 'payments' as const, icon: CreditCard, label: 'Métodos de Pago' },
    { id: 'favorites' as const, icon: Heart, label: 'Favoritos' },
    { id: 'notifications' as const, icon: Bell, label: 'Notificaciones' },
    { id: 'settings' as const, icon: Settings, label: 'Configuración' },
  ];

  return (
    <div className="min-h-screen py-12 lg:py-20">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold mb-2">MI PERFIL</h1>
          <p className="text-white/60">Gestiona tu cuenta y preferencias</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="border border-white/10 bg-white/5 p-6 space-y-6 lg:sticky lg:top-24">
              {/* Profile Info */}
              <div className="text-center pb-6 border-b border-white/10">
                <div className="w-20 h-20 bg-gradient-to-br from-white/20 to-white/5 border border-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <User className="w-10 h-10" />
                </div>
                <h3 className="font-bold mb-1">María González</h3>
                <p className="text-sm text-white/60">maria.gonzalez@email.com</p>
                <div className="mt-3 inline-flex items-center gap-2 bg-white/10 px-3 py-1 text-xs border border-white/20">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>Cliente Verificado</span>
                </div>
              </div>

              {/* Navigation */}
              <nav className="space-y-1">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setCurrentSection(item.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left border-l-2 ${
                        currentSection === item.id
                          ? 'border-white'
                          : 'border-transparent'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-sm">{item.label}</span>
                    </button>
                  );
                })}
              </nav>

              <button className="w-full flex items-center gap-3 px-4 py-3 border-t border-white/10 hover:bg-white/5 transition-colors text-left text-white/60 hover:text-white">
                <LogOut className="w-5 h-5" />
                <span className="text-sm">Cerrar Sesión</span>
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {currentSection === 'account' && <ProfileAccount />}
            {currentSection === 'orders' && <ProfileOrders />}
            {currentSection === 'addresses' && <ProfileAddresses />}
            {currentSection === 'payments' && <ProfilePayments />}
            {currentSection === 'favorites' && <ProfileFavorites />}
            {currentSection === 'notifications' && <ProfileNotifications />}
            {currentSection === 'settings' && <ProfileSettings />}
          </div>
        </div>
      </div>
    </div>
  );
}
