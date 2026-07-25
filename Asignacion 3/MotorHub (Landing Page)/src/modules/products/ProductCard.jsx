import { Star, ShoppingCart, Eye } from 'lucide-react';
import Badge from '../../components/common/Badge';
import { useCart } from '../../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product, onViewDetails }) => {
  const { addItem } = useCart();

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addItem(product);
  };

  const handleViewDetails = () => {
    onViewDetails(product);
  };

  return (
    <div className="product-card" onClick={handleViewDetails}>
      {product.badge && (
        <div className="product-card__badge">
          <Badge text={product.badge} variant="danger" />
        </div>
      )}
      
      <div className="product-card__image-container">
        <img 
          src={product.images?.[0] || product.image} 
          alt={product.name} 
          className="product-card__image"
        />
        <button 
          className="product-card__quick-add"
          onClick={handleAddToCart}
          title="Agregar al carrito"
        >
          <ShoppingCart size={20} />
        </button>
      </div>

      <div className="product-card__content">
        <span className="product-card__brand">{product.brand}</span>
        <h3 className="product-card__name">{product.name}</h3>
        
        <div className="product-card__rating">
          <div className="product-card__stars">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={14} 
                className={`product-card__star ${i < Math.floor(product.rating) ? '' : 'product-card__star--empty'}`}
                fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
              />
            ))}
          </div>
          <span className="product-card__review-count">({product.reviews})</span>
        </div>

        <div className="product-card__compatibility">
          {product.compatibility.slice(0, 2).map((car, index) => (
            <span key={index} className="product-card__compat-tag">{car}</span>
          ))}
          {product.compatibility.length > 2 && (
            <span className="product-card__compat-tag">+{product.compatibility.length - 2}</span>
          )}
        </div>

        <div className="product-card__pricing">
          <span className="product-card__price">${product.price.toFixed(2)}</span>
          <span className="product-card__original-price">${product.originalPrice.toFixed(2)}</span>
          <span className="product-card__discount">-{discount}%</span>
        </div>

        <div className="product-card__actions">
          <button className="product-card__btn product-card__btn--primary" onClick={handleAddToCart}>
            <ShoppingCart size={16} />
            Agregar
          </button>
          <button className="product-card__btn product-card__btn--secondary" onClick={handleViewDetails}>
            <Eye size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
