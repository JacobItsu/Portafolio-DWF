import { useState, useEffect, useCallback } from 'react';
import { getPokemonByGeneration, getPokemonSpecies } from '../../api/pokemonApi';
import { TYPE_COLORS } from '../../api/typeApi';
import { GENERATIONS } from '../../utils/generations';
import { padNumber } from '../../utils/statCalculations';
import { useFavorites } from '../../hooks/useFavorites';
import './Dashboard.css';

function Dashboard({ onSelectPokemon }) {
  const [selectedGen, setSelectedGen] = useState(1);
  const [pokemonList, setPokemonList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [pokemonDescription, setPokemonDescription] = useState('');
  const { toggleFavorite, isFavorite } = useFavorites();

  const loadGeneration = useCallback(async (genId) => {
    setLoading(true);
    try {
      const data = await getPokemonByGeneration(genId);
      const pokemon = data.pokemon_species.map((p, index) => {
        const idMatch = p.url.match(/\/(\d+)\/?$/);
        const id = idMatch ? parseInt(idMatch[1]) : index + 1;
        return {
          id,
          name: p.name,
          url: p.url
        };
      });
      pokemon.sort((a, b) => a.id - b.id);
      setPokemonList(pokemon);
    } catch (err) {
      console.error('Error loading generation:', err);
      setPokemonList([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadGeneration(selectedGen);
  }, [selectedGen, loadGeneration]);

  const handlePokemonClick = async (pokemon) => {
    setSelectedPokemon(pokemon);
    try {
      const speciesData = await getPokemonSpecies(pokemon.id);
      const flavorText = speciesData.flavor_text_entries?.find(
        entry => entry.language.name === 'es'
      )?.flavor_text || speciesData.flavor_text_entries?.find(
        entry => entry.language.name === 'en'
      )?.flavor_text || 'Sin descripción disponible.';
      setPokemonDescription(flavorText.replace(/[\n\f]/g, ' '));
    } catch (err) {
      console.error('Error loading description:', err);
      setPokemonDescription('Error al cargar descripción.');
    }
  };

  const handleAddFavorite = (pokemon, e) => {
    e.stopPropagation();
    toggleFavorite({
      id: pokemon.id,
      name: pokemon.name,
      sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`,
      types: []
    });
  };

  const getSpriteUrl = (id) => {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
  };

  const currentGen = GENERATIONS.find(g => g.id === selectedGen);

  return (
    <div className="dashboard-container">
      <div className="dashboard-sidebar">
        <div className="dashboard-panel">
          <h3 className="panel-title">Generaciones</h3>
          <div className="generation-list">
            {GENERATIONS.map(gen => (
              <button
                key={gen.id}
                className={`generation-item ${selectedGen === gen.id ? 'active' : ''}`}
                onClick={() => setSelectedGen(gen.id)}
                style={{ '--gen-color': gen.color }}
              >
                <span className="gen-item-number">Gen {gen.id}</span>
                <span className="gen-item-region">{gen.region}</span>
                <span className="gen-item-count">{gen.endId - gen.startId + 1} Pokémon</span>
              </button>
            ))}
          </div>
        </div>

        <div className="dashboard-panel">
          <h3 className="panel-title">Pokémon Seleccionado</h3>
          {selectedPokemon ? (
            <div className="selected-pokemon-detail">
              <img
                src={getSpriteUrl(selectedPokemon.id)}
                alt={selectedPokemon.name}
                className="selected-pokemon-img"
              />
              <div className="selected-pokemon-info">
                <span className="selected-pokemon-id">#{padNumber(selectedPokemon.id)}</span>
                <h4 className="selected-pokemon-name">{selectedPokemon.name}</h4>
                <p className="selected-pokemon-desc">{pokemonDescription}</p>
                <div className="selected-pokemon-actions">
                  <button
                    className={`action-btn favorite ${isFavorite(selectedPokemon.id) ? 'active' : ''}`}
                    onClick={(e) => handleAddFavorite(selectedPokemon, e)}
                  >
                    {isFavorite(selectedPokemon.id) ? '★ En Favoritos' : '☆ Agregar a Favoritos'}
                  </button>
                  <button
                    className="action-btn compare"
                    onClick={() => onSelectPokemon(selectedPokemon)}
                  >
                    ⚔️ Comparar
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="no-selection">
              <span>👆</span>
              <p>Selecciona un Pokémon de la lista</p>
            </div>
          )}
        </div>
      </div>

      <div className="dashboard-main">
        <div className="dashboard-header-bar">
          <h2>
            {currentGen?.displayName} - {currentGen?.region}
          </h2>
          <span className="pokemon-count">{pokemonList.length} Pokémon</span>
        </div>

        {loading ? (
          <div className="dashboard-loading">
            <div className="loading-spinner-small"></div>
            <span>Cargando Pokémon...</span>
          </div>
        ) : (
          <div className="pokemon-grid-dashboard">
            {pokemonList.map(pokemon => (
              <div
                key={pokemon.id}
                className={`pokemon-grid-item ${selectedPokemon?.id === pokemon.id ? 'selected' : ''}`}
                onClick={() => handlePokemonClick(pokemon)}
              >
                <img
                  src={getSpriteUrl(pokemon.id)}
                  alt={pokemon.name}
                  className="pokemon-grid-sprite"
                  loading="lazy"
                />
                <span className="pokemon-grid-id">#{padNumber(pokemon.id)}</span>
                <span className="pokemon-grid-name">{pokemon.name}</span>
                <button
                  className={`pokemon-grid-fav ${isFavorite(pokemon.id) ? 'active' : ''}`}
                  onClick={(e) => handleAddFavorite(pokemon, e)}
                  title={isFavorite(pokemon.id) ? 'Quitar de favoritos' : 'Agregar a favoritos'}
                >
                  {isFavorite(pokemon.id) ? '★' : '☆'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
