import { ArrowRight, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function FeaturedCollection() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-black via-zinc-900 to-black border-y border-white/10">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative aspect-square overflow-hidden border border-white/10">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1760328715296-9714daa8a737?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMHRleHRpbGUlMjBmYWJyaWN8ZW58MXx8fHwxNzY5Njc0MDU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Textil artesanal"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="relative aspect-[4/5] overflow-hidden border border-white/10">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1580643668142-265d03d70da2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGZhc2hpb24lMjBsYXRpbmF8ZW58MXx8fHwxNzY5NzE4NjgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Moda urbana"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="relative aspect-[4/5] overflow-hidden border border-white/10">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1763346757162-52d7f30f33ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHdoaXRlJTIwYmxvdXNlJTIwZWxlZ2FudHxlbnwxfHx8fDE3Njk2MTY2MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Blusa elegante"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="relative aspect-square overflow-hidden border border-white/10">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1599626269277-64a797749d6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXhpY2FuJTIwZW1icm9pZGVyeSUyMHBhdHRlcm58ZW58MXx8fHwxNzY5NzE4Njg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Bordado mexicano"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-sm font-semibold">
                    ARTESANAL
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Badge */}
            <div className="absolute top-4 right-4 lg:-top-6 lg:-right-6 w-24 h-24 bg-white text-black rounded-full flex items-center justify-center rotate-12 shadow-2xl">
              <div className="text-center">
                <div className="text-xs font-semibold">100%</div>
                <div className="text-[10px]">MÉXICO</div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-6">
            <div className="inline-block border border-white/20 px-4 py-2 text-sm tracking-widest">
              LÍNEA ARTESANAL
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
              <span className="block">TRADICIÓN</span>
              <span className="block text-white/60">&</span>
              <span className="block">MODERNIDAD</span>
            </h2>

            <p className="text-lg text-white/70 leading-relaxed">
              Cada pieza cuenta una historia. Trabajamos directamente con artesanos mexicanos 
              para crear diseños únicos que fusionan técnicas ancestrales con tendencias 
              contemporáneas.
            </p>

            {/* Features */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 border border-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <Star className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Diseño Exclusivo</h4>
                  <p className="text-sm text-white/60">
                    Piezas limitadas creadas en colaboración con talleres locales
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 border border-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <Star className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Calidad Premium</h4>
                  <p className="text-sm text-white/60">
                    Materiales seleccionados y acabados de primera categoría
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 border border-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <Star className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Comercio Justo</h4>
                  <p className="text-sm text-white/60">
                    Apoyamos directamente a comunidades de artesanos
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-6">
              <button className="bg-white text-black px-8 py-4 hover:bg-white/90 transition-all flex items-center gap-2 group">
                <span className="font-semibold tracking-wide">DESCUBRIR ARTESANAL</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Social Proof */}
            <div className="pt-6 border-t border-white/10">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  <div className="w-10 h-10 rounded-full bg-white/10 border-2 border-black" />
                  <div className="w-10 h-10 rounded-full bg-white/10 border-2 border-black" />
                  <div className="w-10 h-10 rounded-full bg-white/10 border-2 border-black" />
                  <div className="w-10 h-10 rounded-full bg-white/10 border-2 border-black flex items-center justify-center text-xs">
                    +1K
                  </div>
                </div>
                <div className="text-sm text-white/60">
                  Más de 1,000 clientes satisfechos con nuestras piezas artesanales
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
