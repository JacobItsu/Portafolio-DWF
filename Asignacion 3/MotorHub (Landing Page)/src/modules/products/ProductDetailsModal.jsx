import { useState } from 'react';
import { X, Star, ShoppingCart, Minus, Plus, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { useCart } from '../../context/CartContext';
import './ProductDetailsModal.css';

const ProductDetailsModal = ({ product, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addItem } = useCart();

  const images = product.images || [product.image];
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleAddToCart = () => {
    addItem(product, quantity);
    onClose();
  };

  const handleQuantityChange = (delta) => {
    setQuantity(prev => Math.max(1, prev + delta));
  };

  const handlePrevImage = () => {
    setSelectedImage(prev => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setSelectedImage(prev => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="product-details-overlay" onClick={onClose}>
      <div className="product-details" onClick={(e) => e.stopPropagation()}>
        <div className="product-details__header">
          <span style={{ color: 'var(--text-secondary)' }}>Detalles del Producto</span>
          <button className="product-details__close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="product-details__body">
          <div className="product-details__image-section">
            {product.badge && (
              <div className="product-details__badge">
                <Badge text={product.badge} variant="danger" />
              </div>
            )}
            <div className="product-details__gallery">
              <div className="product-details__main-image-wrapper">
                <img 
                  src={images[selectedImage]} 
                  alt={product.name} 
                  className="product-details__image"
                />
                {images.length > 1 && (
                  <>
                    <button className="product-details__nav-btn product-details__nav-btn--prev" onClick={handlePrevImage}>
                      <ChevronLeft size={20} />
                    </button>
                    <button className="product-details__nav-btn product-details__nav-btn--next" onClick={handleNextImage}>
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
                <span className="product-details__image-counter">{selectedImage + 1} / {images.length}</span>
              </div>
              {images.length > 1 && (
                <div className="product-details__thumbnails">
                  {images.map((img, index) => (
                    <button
                      key={index}
                      className={`product-details__thumbnail ${index === selectedImage ? 'product-details__thumbnail--active' : ''}`}
                      onClick={() => setSelectedImage(index)}
                    >
                      <img src={img} alt={`${product.name} - imagen ${index + 1}`} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="product-details__info-section">
            <span className="product-details__brand">{product.brand}</span>
            <h2 className="product-details__name">{product.name}</h2>

            <div className="product-details__rating">
              <div className="product-details__stars">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={18} 
                    className={`product-details__star ${i < Math.floor(product.rating) ? '' : 'product-details__star--empty'}`}
                    fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                  />
                ))}
              </div>
              <span className="product-details__review-text">
                {product.rating} ({product.reviews} reseñas)
              </span>
            </div>

            <p className="product-details__description">{product.description}</p>

            {product.specs && (
              <div className="product-details__specs">
                <span className="product-details__specs-title">Especificaciones</span>
                {product.specs.map((spec, index) => (
                  <div key={index} className="product-details__spec">
                    <Check size={16} className="product-details__spec-icon" />
                    {spec}
                  </div>
                ))}
              </div>
            )}

            <div className="product-details__compatibility">
              <span className="product-details__compat-title">Compatible con</span>
              <div className="product-details__compat-list">
                {product.compatibility.map((car, index) => (
                  <span key={index} className="product-details__compat-item">{car}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="product-details__footer">
          <div className="product-details__pricing">
            <span className="product-details__price">${product.price.toFixed(2)}</span>
            <span className="product-details__original-price">${product.originalPrice.toFixed(2)}</span>
          </div>

          <div className="product-details__actions">
            <div className="product-details__quantity">
              <button 
                className="product-details__qty-btn"
                onClick={() => handleQuantityChange(-1)}
              >
                <Minus size={16} />
              </button>
              <span className="product-details__qty-value">{quantity}</span>
              <button 
                className="product-details__qty-btn"
                onClick={() => handleQuantityChange(1)}
              >
                <Plus size={16} />
              </button>
            </div>
            <Button variant="primary" size="lg" icon={ShoppingCart} onClick={handleAddToCart}>
              Agregar al Carrito
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsModal;
