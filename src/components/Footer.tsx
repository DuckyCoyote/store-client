import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">
      {/* Newsletter Section */}
      <div className="border-b border-white/10 py-12 lg:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h3 className="text-2xl lg:text-3xl font-bold">
              ÚNETE A LA COMUNIDAD
            </h3>
            <p className="text-white/60">
              Suscríbete y recibe 15% de descuento en tu primera compra + acceso exclusivo a nuevas colecciones
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Tu correo electrónico"
                className="flex-1 bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors placeholder:text-white/40"
              />
              <button className="bg-white text-black px-8 py-3 font-semibold hover:bg-white/90 transition-colors whitespace-nowrap">
                SUSCRIBIRSE
              </button>
            </div>
            <p className="text-xs text-white/40">
              Al suscribirte aceptas recibir comunicaciones de marketing. Puedes cancelar en cualquier momento.
            </p>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 space-y-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-1">
                RAÍZ<span className="text-white/60">NACIONAL</span>
              </h2>
              <p className="text-xs text-white/40 tracking-widest">MODA MEXICANA</p>
            </div>
            <p className="text-sm text-white/60 max-w-xs">
              Celebramos el talento nacional con diseños únicos que fusionan tradición y modernidad.
            </p>
            <div className="flex gap-3 pt-2">
              <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h4 className="font-semibold mb-4 tracking-wide">TIENDA</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Mujer</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Hombre</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Artesanal</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Novedades</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Rebajas</a></li>
            </ul>
          </div>

          {/* Help Column */}
          <div>
            <h4 className="font-semibold mb-4 tracking-wide">AYUDA</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Mi Cuenta</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Rastreo de Pedido</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Envíos y Devoluciones</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Guía de Tallas</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-semibold mb-4 tracking-wide">CONTACTO</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-white/60">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Ciudad de México, CDMX</span>
              </li>
              <li className="flex items-center gap-2 text-white/60">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+52 55 1234 5678</span>
              </li>
              <li className="flex items-center gap-2 text-white/60">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>hola@raiznacional.mx</span>
              </li>
            </ul>
            <div className="mt-6 pt-6 border-t border-white/10">
              <p className="text-xs text-white/40 mb-2">HORARIO DE ATENCIÓN</p>
              <p className="text-sm text-white/60">Lun - Vie: 9:00 - 18:00</p>
              <p className="text-sm text-white/60">Sáb: 10:00 - 14:00</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 text-sm text-white/40">
            <p>© 2026 Raíz Nacional. Todos los derechos reservados.</p>
            <div className="flex flex-wrap gap-6 justify-center">
              <a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a>
              <a href="#" className="hover:text-white transition-colors">Política de Privacidad</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>
            <div className="flex gap-4">
              <div className="h-6 w-10 bg-white/10 border border-white/20" />
              <div className="h-6 w-10 bg-white/10 border border-white/20" />
              <div className="h-6 w-10 bg-white/10 border border-white/20" />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="h-1 bg-linear-to-r from-transparent via-white/20 to-transparent" />
    </footer>
  );
}
