import './CategoryCard.css';

const CategoryCard = ({ category, onClick }) => {
  const Icon = category.icon;

  return (
    <div className="category-card" onClick={onClick}>
      <div className="category-card__icon">
        <Icon size={32} />
      </div>
      <h3 className="category-card__name">{category.name}</h3>
      <p className="category-card__description">{category.description}</p>
      <div className="category-card__count">
        <span className="category-card__count-number">{category.count}</span>
        productos
      </div>
    </div>
  );
};

export default CategoryCard;
