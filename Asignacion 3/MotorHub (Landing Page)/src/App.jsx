import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroSection from './modules/hero/HeroSection';
import CategoryGrid from './modules/catalog/CategoryGrid';
import VinSearchBlock from './modules/compatibility/VinSearchBlock';
import FaqAccordion from './modules/faq/FaqAccordion';
import ProductList from './modules/products/ProductList';
import CartDrawer from './modules/cart/CartDrawer';
import CheckoutPage from './modules/checkout/CheckoutPage';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId);
    setCurrentView('products');
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedCategory(null);
  };

  const handleCheckout = () => {
    setCurrentView('checkout');
    window.scrollTo(0, 0);
  };

  const handleCheckoutComplete = () => {
    setCurrentView('home');
    setSelectedCategory(null);
  };

  return (
    <CartProvider>
      <div className="app">
        {currentView !== 'checkout' && <Navbar />}
        
        {currentView === 'home' && (
          <main className="app__main">
            <HeroSection />
            <CategoryGrid onCategoryClick={handleCategoryClick} />
            <VinSearchBlock />
            <FaqAccordion />
          </main>
        )}

        {currentView === 'products' && selectedCategory && (
          <ProductList 
            categoryId={selectedCategory} 
            onBack={handleBackToHome}
          />
        )}

        {currentView === 'checkout' && (
          <CheckoutPage 
            onBack={handleBackToHome}
            onComplete={handleCheckoutComplete}
          />
        )}

        {currentView !== 'checkout' && <Footer />}
        <CartDrawer onCheckout={handleCheckout} />
      </div>
    </CartProvider>
  );
}

export default App;
