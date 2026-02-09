import { Globe, Moon, Eye, Lock, Trash2, Download } from 'lucide-react';

export function ProfileSettings() {
  return (
    <div className="space-y-8">
      {/* Language & Region */}
      <div className="border border-white/10 bg-white/5 p-6 lg:p-8">
        <h2 className="text-xl font-bold mb-6">IDIOMA Y REGIÓN</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-white/60 mb-2">Idioma</label>
            <select className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors">
              <option>Español (México)</option>
              <option>English (US)</option>
              <option>Português (Brasil)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-white/60 mb-2">Moneda</label>
            <select className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors">
              <option>MXN - Peso Mexicano</option>
              <option>USD - Dólar Estadounidense</option>
              <option>EUR - Euro</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-white/60 mb-2">Zona Horaria</label>
            <select className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors">
              <option>(GMT-6) Ciudad de México</option>
              <option>(GMT-5) Nueva York</option>
              <option>(GMT+0) Londres</option>
            </select>
          </div>
        </div>
      </div>

      {/* Appearance */}
      <div className="border border-white/10 bg-white/5 p-6 lg:p-8">
        <h2 className="text-xl font-bold mb-6">APARIENCIA</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-white/60 mb-3">Tema</label>
            <div className="grid grid-cols-3 gap-3">
              <button className="p-4 border-2 border-white bg-white/5 transition-colors text-left">
                <Moon className="w-5 h-5 mb-2" />
                <div className="text-sm font-semibold">Oscuro</div>
              </button>
              <button className="p-4 border border-white/20 hover:bg-white/5 transition-colors text-left">
                <div className="w-5 h-5 mb-2 bg-white rounded-full" />
                <div className="text-sm font-semibold text-white/60">Claro</div>
              </button>
              <button className="p-4 border border-white/20 hover:bg-white/5 transition-colors text-left">
                <div className="w-5 h-5 mb-2 bg-linear-to-r from-white to-black rounded-full" />
                <div className="text-sm font-semibold text-white/60">Auto</div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Privacy */}
      <div className="border border-white/10 bg-white/5 p-6 lg:p-8">
        <h2 className="text-xl font-bold mb-6">PRIVACIDAD</h2>
        <div className="space-y-4">
          <label className="flex items-center justify-between cursor-pointer p-4 border border-white/10 hover:bg-white/5 transition-colors">
            <div>
              <div className="font-semibold mb-1">Perfil público</div>
              <div className="text-sm text-white/60">
                Permite que otros usuarios vean tu perfil y reseñas
              </div>
            </div>
            <input type="checkbox" className="w-5 h-5" />
          </label>

          <label className="flex items-center justify-between cursor-pointer p-4 border border-white/10 hover:bg-white/5 transition-colors">
            <div>
              <div className="font-semibold mb-1">Mostrar historial de compras</div>
              <div className="text-sm text-white/60">
                Muestra productos que has comprado en tu perfil
              </div>
            </div>
            <input type="checkbox" className="w-5 h-5" />
          </label>

          <label className="flex items-center justify-between cursor-pointer p-4 border border-white/10 hover:bg-white/5 transition-colors">
            <div>
              <div className="font-semibold mb-1">Compartir datos de navegación</div>
              <div className="text-sm text-white/60">
                Ayúdanos a mejorar con datos anónimos de uso
              </div>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </label>

          <label className="flex items-center justify-between cursor-pointer p-4 border border-white/10 hover:bg-white/5 transition-colors">
            <div>
              <div className="font-semibold mb-1">Cookies de terceros</div>
              <div className="text-sm text-white/60">
                Permite cookies de redes sociales y análisis
              </div>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </label>
        </div>
      </div>

      {/* Data Management */}
      <div className="border border-white/10 bg-white/5 p-6 lg:p-8">
        <h2 className="text-xl font-bold mb-6">GESTIÓN DE DATOS</h2>
        <div className="space-y-3">
          <button className="w-full flex items-center justify-between p-4 border border-white/10 hover:bg-white/5 transition-colors text-left">
            <div className="flex items-center gap-3">
              <Download className="w-5 h-5" />
              <div>
                <div className="font-semibold mb-1">Descargar mis datos</div>
                <div className="text-sm text-white/60">
                  Obtén una copia de toda tu información
                </div>
              </div>
            </div>
            <span className="text-white/40">→</span>
          </button>

          <button className="w-full flex items-center justify-between p-4 border border-white/10 hover:bg-white/5 transition-colors text-left">
            <div className="flex items-center gap-3">
              <Eye className="w-5 h-5" />
              <div>
                <div className="font-semibold mb-1">Ver datos almacenados</div>
                <div className="text-sm text-white/60">
                  Revisa qué información guardamos sobre ti
                </div>
              </div>
            </div>
            <span className="text-white/40">→</span>
          </button>

          <button className="w-full flex items-center justify-between p-4 border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 transition-colors text-left">
            <div className="flex items-center gap-3">
              <Trash2 className="w-5 h-5 text-red-400" />
              <div>
                <div className="font-semibold mb-1 text-red-400">Eliminar mi cuenta</div>
                <div className="text-sm text-white/60">
                  Esta acción no se puede deshacer
                </div>
              </div>
            </div>
            <span className="text-red-400">→</span>
          </button>
        </div>
      </div>

      {/* Session Management */}
      <div className="border border-white/10 bg-white/5 p-6 lg:p-8">
        <h2 className="text-xl font-bold mb-6">SESIONES ACTIVAS</h2>
        <div className="space-y-4">
          <div className="p-4 border border-white/10">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="font-semibold mb-1">MacBook Pro</div>
                <div className="text-sm text-white/60">Ciudad de México, México</div>
              </div>
              <span className="text-xs bg-green-500/20 border border-green-500/30 text-green-300 px-3 py-1">
                ACTUAL
              </span>
            </div>
            <div className="text-xs text-white/40">
              Chrome • Última actividad: Ahora
            </div>
          </div>

          <div className="p-4 border border-white/10 hover:bg-white/5 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="font-semibold mb-1">iPhone 14</div>
                <div className="text-sm text-white/60">Ciudad de México, México</div>
              </div>
              <button className="text-xs border border-white/20 px-3 py-1 hover:bg-white/5 transition-colors">
                CERRAR SESIÓN
              </button>
            </div>
            <div className="text-xs text-white/40">
              Safari • Última actividad: Hace 2 horas
            </div>
          </div>

          <div className="p-4 border border-white/10 hover:bg-white/5 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="font-semibold mb-1">iPad Air</div>
                <div className="text-sm text-white/60">Ciudad de México, México</div>
              </div>
              <button className="text-xs border border-white/20 px-3 py-1 hover:bg-white/5 transition-colors">
                CERRAR SESIÓN
              </button>
            </div>
            <div className="text-xs text-white/40">
              Safari • Última actividad: Hace 1 día
            </div>
          </div>
        </div>
        
        <button className="w-full mt-4 border border-red-500/30 px-4 py-3 hover:bg-red-500/10 transition-colors text-sm text-red-400 font-semibold">
          CERRAR TODAS LAS SESIONES
        </button>
      </div>

      {/* Legal */}
      <div className="border border-white/10 bg-white/5 p-6 lg:p-8">
        <h2 className="text-xl font-bold mb-6">LEGAL</h2>
        <div className="space-y-3">
          <button className="w-full flex items-center justify-between p-4 border border-white/10 hover:bg-white/5 transition-colors text-left">
            <span>Términos y Condiciones</span>
            <span className="text-white/40">→</span>
          </button>
          <button className="w-full flex items-center justify-between p-4 border border-white/10 hover:bg-white/5 transition-colors text-left">
            <span>Política de Privacidad</span>
            <span className="text-white/40">→</span>
          </button>
          <button className="w-full flex items-center justify-between p-4 border border-white/10 hover:bg-white/5 transition-colors text-left">
            <span>Política de Cookies</span>
            <span className="text-white/40">→</span>
          </button>
          <button className="w-full flex items-center justify-between p-4 border border-white/10 hover:bg-white/5 transition-colors text-left">
            <span>Política de Devoluciones</span>
            <span className="text-white/40">→</span>
          </button>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex gap-3">
        <button className="bg-white text-black px-6 py-3 font-semibold hover:bg-white/90 transition-colors">
          GUARDAR CONFIGURACIÓN
        </button>
        <button className="border border-white/20 px-6 py-3 hover:bg-white/5 transition-colors">
          RESTABLECER
        </button>
      </div>
    </div>
  );
}
