import { useState } from 'react';
import { TYPE_COLORS } from '../../api/typeApi';
import { formatPokemonName, padNumber, getStatsArray } from '../../utils/statCalculations';
import { useFavorites } from '../../hooks/useFavorites';
import './PokemonCard.css';

function PokemonCard({ pokemon, onClick, isSelected = false, compact = false }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const { toggleFavorite, isFavorite } = useFavorites();

  if (!pokemon) return null;

  const id = pokemon.id;
  const name = pokemon.name;
  const types = pokemon.types?.map(t => t.type.name) || [];
  const sprite = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
  const stats = pokemon.statsArray || getStatsArray(pokemon);
  const totalStats = pokemon.totalStats || stats.reduce((sum, s) => sum + s.value, 0);
  const favorite = isFavorite(id);

  const primaryType = types[0] || 'normal';
  const typeColor = TYPE_COLORS[primaryType];

  const getTypeEffect = (type) => {
    const effects = {
      fire: 'flame-effect',
      water: 'wave-effect',
      grass: 'leaf-effect',
      electric: 'spark-effect',
      ice: 'frost-effect',
      dragon: 'glow-effect',
      fairy: 'sparkle-effect',
      fighting: 'impact-effect',
      psychic: 'pulse-effect',
      ghost: 'ethereal-effect',
      dark: 'shadow-effect',
      steel: 'metal-effect',
      poison: 'bubble-effect',
      ground: 'earth-effect',
      flying: 'float-effect',
      bug: 'wiggle-effect',
      rock: 'crack-effect',
      normal: 'neutral-effect'
    };
    return effects[type] || 'neutral-effect';
  };

  const cardClassName = `pokemon-card ${getTypeEffect(primaryType)} ${isSelected ? 'selected' : ''} ${compact ? 'compact' : ''} ${isHovered ? 'hovered' : ''}`;

  return (
    <div
      className={cardClassName}
      onClick={() => onClick?.(pokemon)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        '--type-color': typeColor,
        '--type-gradient': `linear-gradient(135deg, ${typeColor}22, ${typeColor}44)`
      }}
    >
      <div className="pokemon-card-header">
        <span className="pokemon-number">#{padNumber(id)}</span>
        <button
          className={`favorite-button ${favorite ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(pokemon);
          }}
        >
          {favorite ? '★' : '☆'}
        </button>
      </div>

      <div className="pokemon-image-container">
        {isHovered && (
          <div className={`type-effect ${getTypeEffect(primaryType)}`}></div>
        )}
        <img
          src={sprite}
          alt={name}
          className={`pokemon-sprite ${imageLoaded ? 'loaded' : ''}`}
          onLoad={() => setImageLoaded(true)}
          loading="lazy"
        />
        {!imageLoaded && <div className="sprite-placeholder"></div>}
      </div>

      <div className="pokemon-info">
        <h3 className="pokemon-name">{formatPokemonName(name)}</h3>

        <div className="pokemon-types">
          {types.map(type => (
            <span
              key={type}
              className="type-badge"
              style={{ backgroundColor: TYPE_COLORS[type] }}
            >
              {type}
            </span>
          ))}
        </div>

        {!compact && (
          <div className="pokemon-stats-preview">
            <div className="stat-bar-container">
              {stats.slice(0, 6).map(stat => (
                <div key={stat.name} className="stat-bar-item">
                  <span className="stat-bar-label">{stat.abbreviation}</span>
                  <div className="stat-bar-bg">
                    <div
                      className="stat-bar-fill"
                      style={{
                        width: `${Math.min((stat.value / 255) * 100, 100)}%`,
                        backgroundColor: stat.color
                      }}
                    ></div>
                  </div>
                  <span className="stat-bar-value">{stat.value}</span>
                </div>
              ))}
            </div>
            <div className="total-stats">
              <span>Total: {totalStats}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PokemonCard;
