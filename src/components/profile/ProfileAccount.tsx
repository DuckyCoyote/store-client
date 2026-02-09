export function ProfileAccount() {
  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="border border-white/10 bg-white/5 p-6">
          <div className="text-2xl font-bold mb-1">12</div>
          <div className="text-sm text-white/60">Pedidos</div>
        </div>
        <div className="border border-white/10 bg-white/5 p-6">
          <div className="text-2xl font-bold mb-1">$15,420</div>
          <div className="text-sm text-white/60">Total Gastado</div>
        </div>
        <div className="border border-white/10 bg-white/5 p-6">
          <div className="text-2xl font-bold mb-1">8</div>
          <div className="text-sm text-white/60">Favoritos</div>
        </div>
        <div className="border border-white/10 bg-white/5 p-6">
          <div className="text-2xl font-bold mb-1">4.9★</div>
          <div className="text-sm text-white/60">Calificación</div>
        </div>
      </div>

      {/* Account Info */}
      <div className="border border-white/10 bg-white/5 p-6 lg:p-8">
        <h2 className="text-xl font-bold mb-6">INFORMACIÓN DE LA CUENTA</h2>
        <div className="grid lg:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm text-white/60 mb-2">Nombre Completo</label>
            <input
              type="text"
              defaultValue="María González"
              className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm text-white/60 mb-2">Correo Electrónico</label>
            <input
              type="email"
              defaultValue="maria.gonzalez@email.com"
              className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm text-white/60 mb-2">Teléfono</label>
            <input
              type="tel"
              defaultValue="+52 55 1234 5678"
              className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm text-white/60 mb-2">Fecha de Nacimiento</label>
            <input
              type="date"
              defaultValue="1995-03-15"
              className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
            />
          </div>
        </div>
        <div className="mt-6 flex gap-3">
          <button className="bg-white text-black px-6 py-3 font-semibold hover:bg-white/90 transition-colors">
            GUARDAR CAMBIOS
          </button>
          <button className="border border-white/20 px-6 py-3 hover:bg-white/5 transition-colors">
            CANCELAR
          </button>
        </div>
      </div>

      {/* Security */}
      <div className="border border-white/10 bg-white/5 p-6 lg:p-8">
        <h2 className="text-xl font-bold mb-6">SEGURIDAD Y PRIVACIDAD</h2>
        <div className="space-y-4">
          <button className="w-full flex items-center justify-between p-4 border border-white/10 hover:bg-white/5 transition-colors text-left">
            <div>
              <div className="font-semibold mb-1">Cambiar Contraseña</div>
              <div className="text-sm text-white/60">Última actualización: 15 Ene 2026</div>
            </div>
            <span className="text-white/40">→</span>
          </button>
          <button className="w-full flex items-center justify-between p-4 border border-white/10 hover:bg-white/5 transition-colors text-left">
            <div>
              <div className="font-semibold mb-1">Autenticación de Dos Factores</div>
              <div className="text-sm text-white/60">
                <span className="text-green-400">● Activado</span>
              </div>
            </div>
            <span className="text-white/40">→</span>
          </button>
          <button className="w-full flex items-center justify-between p-4 border border-white/10 hover:bg-white/5 transition-colors text-left">
            <div>
              <div className="font-semibold mb-1">Dispositivos Conectados</div>
              <div className="text-sm text-white/60">3 dispositivos activos</div>
            </div>
            <span className="text-white/40">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
