import { ArrowRight, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left content */}
          <div className="space-y-6 lg:space-y-8 relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm tracking-wide">Nueva Colección Primavera 2026</span>
            </div>
            
            <h2 className="text-4xl lg:text-6xl xl:text-7xl font-bold leading-tight">
              <span className="block">DISEÑO</span>
              <span className="block text-white/60">MEXICANO</span>
              <span className="block bg-linear-to-r from-white to-white/60 bg-clip-text text-transparent">
                AUTÉNTICO
              </span>
            </h2>

            <p className="text-lg text-white/70 max-w-md">
              Descubre piezas únicas creadas por talento nacional. 
              Moda consciente que celebra nuestra cultura y tradición.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-white text-black px-8 py-4 rounded-none hover:bg-white/90 transition-all flex items-center gap-2 group">
                <span className="font-semibold tracking-wide">EXPLORAR COLECCIÓN</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border-2 border-white px-8 py-4 rounded-none hover:bg-white hover:text-black transition-all">
                <span className="font-semibold tracking-wide">VER ARTESANAL</span>
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
              <div>
                <div className="text-2xl font-bold">100%</div>
                <div className="text-xs text-white/50 tracking-wide">NACIONAL</div>
              </div>
              <div>
                <div className="text-2xl font-bold">500+</div>
                <div className="text-xs text-white/50 tracking-wide">DISEÑOS</div>
              </div>
              <div>
                <div className="text-2xl font-bold">4.9★</div>
                <div className="text-xs text-white/50 tracking-wide">RATING</div>
              </div>
            </div>
          </div>

          {/* Right image grid */}
          <div className="grid grid-cols-2 gap-4 relative">
            <div className="space-y-4">
              <div className="relative aspect-3/4 overflow-hidden border border-white/10 group">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1613005785266-34fc5c738227?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwd29tYW4lMjBibGFjayUyMGNsb3RoaW5nfGVufDF8fHx8MTc2OTcxODY4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Fashion Model 1"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white text-black text-xs px-3 py-1 font-semibold">
                  NUEVO
                </div>
              </div>
              <div className="relative aspect-3/4 overflow-hidden border border-white/10 group">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1635650804060-bb009bcb2ea5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbWFuJTIwc3RyZWV0d2VhcnxlbnwxfHx8fDE3Njk3MTg2ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Fashion Model 2"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
            <div className="space-y-4 mt-8">
              <div className="relative aspect-3/4 overflow-hidden border border-white/10 group">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1619027131391-87eadec6a398?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNhc3VhbCUyMG91dGZpdHxlbnwxfHx8fDE3Njk3MTg2ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Fashion Model 3"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="relative aspect-3/4 overflow-hidden border border-white/10 group">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1761164920960-2d776a18998c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZHJlc3MlMjBtb2RlbHxlbnwxfHx8fDE3Njk3MTg2ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Fashion Model 4"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white text-black text-xs px-3 py-1 font-semibold">
                  -30%
                </div>
              </div>
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/5 backdrop-blur-sm border border-white/10 -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
