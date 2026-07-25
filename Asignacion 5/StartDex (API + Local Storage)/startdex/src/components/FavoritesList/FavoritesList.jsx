import { useFavorites } from '../../hooks/useFavorites';
import { TYPE_COLORS } from '../../api/typeApi';
import './FavoritesList.css';

function FavoritesList({ onSelectPokemon }) {
  const { favorites, removeFavorite, clearFavorites, count } = useFavorites();

  const getSpriteUrl = (id) => {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
  };

  if (count === 0) {
    return (
      <div className="favorites-container empty">
        <div className="favorites-empty-state">
          <span className="favorites-empty-icon">★</span>
          <p>No hay favoritos aún</p>
          <span className="favorites-hint">Haz clic en la estrella de una tarjeta para agregar</span>
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-container">
      <div className="favorites-header">
        <h3>Favoritos ({count})</h3>
        <button className="clear-favorites-btn" onClick={clearFavorites}>
          Limpiar
        </button>
      </div>
      <div className="favorites-grid">
        {favorites.map(pokemon => (
          <div
            key={pokemon.id}
            className="favorite-item"
            onClick={() => onSelectPokemon?.(pokemon)}
          >
            <img
              src={getSpriteUrl(pokemon.id)}
              alt={pokemon.name}
              className="favorite-sprite"
              loading="lazy"
            />
            <div className="favorite-info">
              <span className="favorite-id">#{String(pokemon.id).padStart(3, '0')}</span>
              <span className="favorite-name">{pokemon.name}</span>
              <div className="favorite-types">
                {pokemon.types?.map(type => (
                  <span
                    key={type}
                    className="favorite-type-dot"
                    style={{ backgroundColor: TYPE_COLORS[type] }}
                  ></span>
                ))}
              </div>
            </div>
            <button
              className="remove-favorite-btn"
              onClick={(e) => {
                e.stopPropagation();
                removeFavorite(pokemon.id);
              }}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FavoritesList;
