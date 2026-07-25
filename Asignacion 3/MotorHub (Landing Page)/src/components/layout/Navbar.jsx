import { useState, useEffect } from 'react';
import { Menu, X, ShoppingCart } from 'lucide-react';
import logo from '../../assets/logo.svg';
import { navLinks } from '../../config/navLinks';
import Button from '../common/Button';
import { useCart } from '../../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { getCartCount, toggleCart } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__container">
        <a href="#hero" className="navbar__logo">
          <img src={logo} alt="MotorHub" className="navbar__logo-icon" />
          <span className="navbar__logo-text">MOTORHUB</span>
        </a>

        <ul className="navbar__links">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={link.href} className="navbar__link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar__actions">
          <button className="navbar__cart-btn" onClick={toggleCart}>
            <ShoppingCart size={22} />
            {getCartCount() > 0 && (
              <span className="navbar__cart-count">{getCartCount()}</span>
            )}
          </button>
          <Button variant="primary" size="sm">
            Cotizar Ahora
          </Button>
        </div>

        <button 
          className="navbar__mobile-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div className={`navbar__mobile-menu ${isMobileMenuOpen ? 'active' : ''}`}>
        {navLinks.map((link) => (
          <a 
            key={link.id} 
            href={link.href} 
            className="navbar__mobile-link"
            onClick={handleLinkClick}
          >
            {link.label}
          </a>
        ))}
        <Button variant="primary" size="lg" className="navbar__mobile-cta">
          Cotizar Ahora
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;
