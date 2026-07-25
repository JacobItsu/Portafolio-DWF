import { useState } from 'react';
import { ArrowLeft, Filter, Package } from 'lucide-react';
import { getProductsByCategory } from '../../config/products';
import { categories } from '../../config/categories';
import ProductCard from './ProductCard';
import ProductDetailsModal from './ProductDetailsModal';
import './ProductList.css';

const ProductList = ({ categoryId, onBack }) => {
  const [sortBy, setSortBy] = useState('default');
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  const category = categories.find(c => c.id === categoryId);
  let products = getProductsByCategory(categoryId);

  const sortProducts = (productsToSort) => {
    switch (sortBy) {
      case 'price-low':
        return [...productsToSort].sort((a, b) => a.price - b.price);
      case 'price-high':
        return [...productsToSort].sort((a, b) => b.price - a.price);
      case 'rating':
        return [...productsToSort].sort((a, b) => b.rating - a.rating);
      case 'reviews':
        return [...productsToSort].sort((a, b) => b.reviews - a.reviews);
      default:
        return productsToSort;
    }
  };

  products = sortProducts(products);

  return (
    <div className="product-list-overlay">
      <div className="product-list">
        <div className="product-list__container">
          <div className="product-list__header">
            <div className="product-list__title-section">
              <button className="product-list__back-btn" onClick={onBack}>
                <ArrowLeft size={20} />
              </button>
              <div>
                <h1 className="product-list__title">
                  {category?.name || 'Repuestos'}
                </h1>
                <span className="product-list__count">
                  {products.length} productos disponibles
                </span>
              </div>
            </div>

            <div className="product-list__filters">
              <Filter size={18} style={{ color: 'var(--text-secondary)' }} />
              <select 
                className="product-list__filter-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Ordenar por</option>
                <option value="price-low">Menor precio</option>
                <option value="price-high">Mayor precio</option>
                <option value="rating">Mejor valorados</option>
                <option value="reviews">Más reseñas</option>
              </select>
            </div>
          </div>

          {products.length > 0 ? (
            <div className="product-list__grid">
              {products.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product}
                  onViewDetails={setSelectedProduct}
                />
              ))}
            </div>
          ) : (
            <div className="product-list__empty">
              <Package size={64} className="product-list__empty-icon" />
              <h3 className="product-list__empty-title">No hay productos disponibles</h3>
              <p>Pronto agregaremos más repuestos a esta categoría</p>
            </div>
          )}
        </div>
      </div>

      {selectedProduct && (
        <ProductDetailsModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
};

export default ProductList;
