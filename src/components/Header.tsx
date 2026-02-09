import { ShoppingBag, Search, User, Heart, Menu } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  onNavigate: (view: 'home' | 'mens' | 'profile' | 'flashsale' | 'bestsellers') => void;
  onOpenCart: () => void;
  onOpenFavorites: () => void;
  onOpenSearch: () => void;
  onOpenAuth: () => void;
  isLoggedIn: boolean;
}

export function Header({ onNavigate, onOpenCart, onOpenFavorites, onOpenSearch, onOpenAuth, isLoggedIn }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleProfileClick = () => {
    if (isLoggedIn) {
      onNavigate('profile');
    } else {
      onOpenAuth();
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-black border-b border-white/10 backdrop-blur-sm">
      {/* Top announcement bar */}
      <div className="bg-linear-to-r from-white via-zinc-200 to-white text-black py-2 px-4 text-center text-sm">
        <span className="font-semibold">🇲🇽 HECHO EN MÉXICO</span> • Envío gratis en compras mayores a $800
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Mobile menu button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 hover:bg-white/5 rounded-lg transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo */}
          <button 
            onClick={() => onNavigate('home')}
            className="flex-1 lg:flex-none text-center lg:text-left"
          >
            <h1 className="text-2xl font-bold tracking-tight">
              RAÍZ<span className="text-white/60">NACIONAL</span>
            </h1>
            <p className="text-xs text-white/40 tracking-widest">MODA MEXICANA</p>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 flex-1 justify-center">
            <button onClick={() => onNavigate('home')} className="text-sm hover:text-white/60 transition-colors tracking-wide">MUJER</button>
            <button onClick={() => onNavigate('mens')} className="text-sm hover:text-white/60 transition-colors tracking-wide">HOMBRE</button>
            <button onClick={() => onNavigate('home')} className="text-sm hover:text-white/60 transition-colors tracking-wide">NOVEDADES</button>
            <button onClick={() => onNavigate('home')} className="text-sm hover:text-white/60 transition-colors tracking-wide">ARTESANAL</button>
            <button onClick={() => onNavigate('home')} className="text-sm hover:text-white/60 transition-colors tracking-wide">REBAJAS</button>
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-3">
            <button 
              onClick={onOpenSearch}
              className="p-2 hover:bg-white/5 rounded-lg transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
            <button 
              onClick={handleProfileClick}
              className="hidden sm:block p-2 hover:bg-white/5 rounded-lg transition-colors relative"
            >
              <User className="w-5 h-5" />
              {isLoggedIn && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full border-2 border-black" />
              )}
            </button>
            <button 
              onClick={onOpenFavorites}
              className="hidden sm:block p-2 hover:bg-white/5 rounded-lg transition-colors relative"
            >
              <Heart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-white text-black text-xs rounded-full w-4 h-4 flex items-center justify-center">
                3
              </span>
            </button>
            <button 
              onClick={onOpenCart}
              className="p-2 hover:bg-white/5 rounded-lg transition-colors relative"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-white text-black text-xs rounded-full w-4 h-4 flex items-center justify-center">
                2
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden mt-4 pt-4 border-t border-white/10 space-y-3">
            <button onClick={() => { onNavigate('home'); setIsMenuOpen(false); }} className="block text-sm hover:text-white/60 transition-colors tracking-wide py-2 w-full text-left">MUJER</button>
            <button onClick={() => { onNavigate('mens'); setIsMenuOpen(false); }} className="block text-sm hover:text-white/60 transition-colors tracking-wide py-2 w-full text-left">HOMBRE</button>
            <button onClick={() => { onNavigate('home'); setIsMenuOpen(false); }} className="block text-sm hover:text-white/60 transition-colors tracking-wide py-2 w-full text-left">NOVEDADES</button>
            <button onClick={() => { onNavigate('home'); setIsMenuOpen(false); }} className="block text-sm hover:text-white/60 transition-colors tracking-wide py-2 w-full text-left">ARTESANAL</button>
            <button onClick={() => { onNavigate('home'); setIsMenuOpen(false); }} className="block text-sm hover:text-white/60 transition-colors tracking-wide py-2 w-full text-left">REBAJAS</button>
            <button onClick={() => { onNavigate('profile'); setIsMenuOpen(false); }} className="block text-sm hover:text-white/60 transition-colors tracking-wide py-2 w-full text-left border-t border-white/10 pt-3 mt-3">MI PERFIL</button>
          </nav>
        )}
      </div>
    </header>
  );
}