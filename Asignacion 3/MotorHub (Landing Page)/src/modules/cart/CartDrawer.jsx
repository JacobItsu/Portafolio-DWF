import { X, ShoppingCart, Minus, Plus, Trash2, CreditCard, ShoppingBag } from 'lucide-react';
import Button from '../../components/common/Button';
import { useCart } from '../../context/CartContext';
import './CartDrawer.css';

const CartDrawer = ({ onCheckout }) => {
  const { 
    items, 
    isCartOpen, 
    setIsCartOpen, 
    removeItem, 
    updateQuantity, 
    getCartTotal, 
    getCartCount 
  } = useCart();

  if (!isCartOpen) return null;

  const subtotal = getCartTotal();
  const shipping = subtotal > 150 ? 0 : 12.99;
  const tax = subtotal * 0.16;
  const total = subtotal + shipping + tax;

  const handleCheckout = () => {
    setIsCartOpen(false);
    onCheckout();
  };

  return (
    <>
      <div className="cart-overlay" onClick={() => setIsCartOpen(false)} />
      <div className="cart-drawer">
        <div className="cart-drawer__header">
          <h2 className="cart-drawer__title">
            <ShoppingCart size={24} />
            Mi Carrito
            <span className="cart-drawer__count">{getCartCount()}</span>
          </h2>
          <button className="cart-drawer__close" onClick={() => setIsCartOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="cart-drawer__items">
          {items.length === 0 ? (
            <div className="cart-drawer__empty">
              <ShoppingBag size={64} className="cart-drawer__empty-icon" />
              <h3 className="cart-drawer__empty-title">Tu carrito está vacío</h3>
              <p>Agrega repuestos para comenzar tu compra</p>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.images?.[0] || item.image} alt={item.name} className="cart-item__image" />
                <div className="cart-item__info">
                  <span className="cart-item__brand">{item.brand}</span>
                  <h4 className="cart-item__name">{item.name}</h4>
                  <span className="cart-item__price">${item.price.toFixed(2)}</span>
                  <div className="cart-item__controls">
                    <button 
                      className="cart-item__qty-btn"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Minus size={14} />
                    </button>
                    <span className="cart-item__qty">{item.quantity}</span>
                    <button 
                      className="cart-item__qty-btn"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus size={14} />
                    </button>
                    <button 
                      className="cart-item__remove"
                      onClick={() => removeItem(item.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-drawer__summary">
              <div className="cart-drawer__summary-row">
                <span>Subtotal ({getCartCount()} items)</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="cart-drawer__summary-row">
                <span>Envío</span>
                <span>{shipping === 0 ? '¡Gratis!' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="cart-drawer__summary-row">
                <span>IVA (16%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="cart-drawer__summary-row cart-drawer__summary-row--total">
                <span>Total</span>
                <span className="cart-drawer__total-price">${total.toFixed(2)}</span>
              </div>
            </div>
            <Button 
              variant="primary" 
              size="lg" 
              icon={CreditCard}
              className="cart-drawer__checkout-btn"
              onClick={handleCheckout}
            >
              Proceder al Pago
            </Button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
