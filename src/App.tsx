import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { CategoryBanner } from './components/CategoryBanner';
import { FeaturedCollection } from './components/FeaturedCollection';
import { Footer } from './components/Footer';
import { MensCatalog } from './components/MensCatalog';
import { Profile } from './components/Profile';
import { Cart } from './components/Cart';
import { Favorites } from './components/Favorites';
import { SearchModal } from './components/SearchModal';
import { FlashSale } from './components/FlashSale';
import { BestSellers } from './components/BestSellers';
import { ProductDetail } from './components/ProductDetail';
import { AuthModal } from './components/AuthModal';

type ViewType =
  | 'home'
  | 'mens'
  | 'profile'
  | 'flashsale'
  | 'bestsellers'
  | 'product';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<number | null>(
    null,
  );

  const handleProductClick = (productId: number) => {
    setSelectedProductId(productId);
    setCurrentView('product');
  };

  const handleBackFromProduct = () => {
    setCurrentView('home');
    setSelectedProductId(null);
  };

  const handleNavigate = (view: ViewType) => {
    // Check if user is trying to access profile without being logged in
    if (view === 'profile' && !isLoggedIn) {
      setIsAuthOpen(true);
      return;
    }
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentView('profile');
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Header
        onNavigate={(view) => handleNavigate(view as ViewType)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        isLoggedIn={isLoggedIn}
      />

      {currentView === 'home' && (
        <>
          <Hero />
          <CategoryBanner
            onNavigate={(view) => handleNavigate(view as ViewType)}
          />
          <ProductGrid onProductClick={handleProductClick} />
          <FeaturedCollection />
        </>
      )}

      {currentView === 'mens' && (
        <MensCatalog onProductClick={handleProductClick} />
      )}
      {currentView === 'profile' && <Profile />}
      {currentView === 'flashsale' && (
        <FlashSale onProductClick={handleProductClick} />
      )}
      {currentView === 'bestsellers' && (
        <BestSellers onProductClick={handleProductClick} />
      )}
      {currentView === 'product' && selectedProductId && (
        <ProductDetail
          productId={selectedProductId}
          onBack={handleBackFromProduct}
        />
      )}

      <Footer />

      {/* Modals */}
      {isCartOpen && <Cart onClose={() => setIsCartOpen(false)} />}
      {isFavoritesOpen && (
        <Favorites onClose={() => setIsFavoritesOpen(false)} />
      )}
      {isSearchOpen && (
        <SearchModal
          onClose={() => setIsSearchOpen(false)}
          onProductClick={handleProductClick}
        />
      )}
      {isAuthOpen && (
        <AuthModal onClose={() => setIsAuthOpen(false)} onLogin={handleLogin} />
      )}
    </div>
  );
}
