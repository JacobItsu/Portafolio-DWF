import { categories } from '../../config/categories';
import CategoryCard from './CategoryCard';
import './CategoryGrid.css';

const CategoryGrid = ({ onCategoryClick }) => {
  return (
    <section id="catalog" className="category-grid">
      <div className="category-grid__container">
        <div className="category-grid__header">
          <h2 className="category-grid__title">Explora por Categoría</h2>
          <p className="category-grid__subtitle">
            Encuentra exactamente lo que necesitas para tu vehículo
          </p>
        </div>

        <div className="category-grid__grid">
          {categories.map((category) => (
            <CategoryCard 
              key={category.id} 
              category={category}
              onClick={() => onCategoryClick(category.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
