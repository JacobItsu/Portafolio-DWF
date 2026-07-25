import { useState } from 'react';
import { PokemonProvider, usePokemonContext } from './context/PokemonContext';
import { useTheme } from './hooks/useTheme';
import { useFavorites } from './hooks/useFavorites';
import SearchBar from './components/SearchBar/SearchBar';
import PokemonCard from './components/PokemonCard/PokemonCard';
import RadarChart from './components/RadarChart/RadarChart';
import TypeComparison from './components/TypeComparison/TypeComparison';
import FavoritesList from './components/FavoritesList/FavoritesList';
import ComparisonPanel from './components/ComparisonPanel/ComparisonPanel';
import EvolutionChain from './components/EvolutionChain/EvolutionChain';
import ThemeToggle from './components/ThemeToggle/ThemeToggle';
import ExportButton from './components/ExportButton/ExportButton';
import Dashboard from './components/Dashboard/Dashboard';
import './App.css';

function AppContent() {
  const [activeTab, setActiveTab] = useState('compare');
  const {
    pokemon1,
    pokemon2,
    loading,
    error,
    fetchPokemon,
    clearSelection
  } = usePokemonContext();

  const { theme } = useTheme();
  const { favorites } = useFavorites();

  const handleSelectFromFavorites = async (pokemon) => {
    if (!pokemon1) {
      await fetchPokemon(pokemon.name, 1);
    } else if (!pokemon2) {
      await fetchPokemon(pokemon.name, 2);
    }
  };

  const handleSelectFromDashboard = async (pokemon) => {
    if (!pokemon1) {
      await fetchPokemon(pokemon.name, 1);
      setActiveTab('compare');
    } else if (!pokemon2) {
      await fetchPokemon(pokemon.name, 2);
      setActiveTab('compare');
    } else {
      await fetchPokemon(pokemon.name, 1);
      setActiveTab('compare');
    }
  };

  return (
    <div className={`app ${theme}`} data-theme={theme}>
      <header className="app-header">
        <div className="header-content">
          <div className="logo-section">
            <h1 className="app-title">
              <span className="title-start">Start</span>
              <span className="title-dex">Dex</span>
            </h1>
            <p className="app-subtitle">Pokédex Analítica y Comparativa</p>
          </div>

          <nav className="nav-tabs">
            <button
              className={`nav-tab ${activeTab === 'compare' ? 'active' : ''}`}
              onClick={() => setActiveTab('compare')}
            >
              ⚔️ Comparar
            </button>
            <button
              className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              📊 Explorar
            </button>
            <button
              className={`nav-tab ${activeTab === 'favorites' ? 'active' : ''}`}
              onClick={() => setActiveTab('favorites')}
            >
              ★ Favoritos ({favorites.length})
            </button>
          </nav>

          <div className="header-actions">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="app-main">
        {activeTab === 'compare' && (
          <>
            <div className="search-section">
              <div className="search-container">
                <div className="search-slot">
                  <h3 className="search-label">Pokémon 1</h3>
                  <SearchBar slot={1} placeholder="Buscar primer Pokémon..." />
                  {pokemon1 && (
                    <button
                      className="clear-button"
                      onClick={() => clearSelection(1)}
                    >
                      ×
                    </button>
                  )}
                </div>
                <div className="search-slot">
                  <h3 className="search-label">Pokémon 2</h3>
                  <SearchBar slot={2} placeholder="Buscar segundo Pokémon..." />
                  {pokemon2 && (
                    <button
                      className="clear-button"
                      onClick={() => clearSelection(2)}
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>
            </div>

            {error && (
              <div className="error-message">
                <span className="error-icon">⚠️</span>
                <span>{error}</span>
              </div>
            )}

            {loading && (
              <div className="loading-overlay">
                <div className="loading-spinner"></div>
                <span>Cargando datos del Pokémon...</span>
              </div>
            )}

            <div className="content-layout">
              <aside className="sidebar">
                <FavoritesList onSelectPokemon={handleSelectFromFavorites} />
              </aside>

              <div className="main-content">
                <div className="selection-cards">
                  <div className="selection-slot">
                    {pokemon1 ? (
                      <PokemonCard pokemon={pokemon1} isSelected />
                    ) : (
                      <div className="empty-slot">
                        <span className="empty-slot-icon">?</span>
                        <span>Selecciona un Pokémon</span>
                      </div>
                    )}
                  </div>
                  <div className="vs-badge">VS</div>
                  <div className="selection-slot">
                    {pokemon2 ? (
                      <PokemonCard pokemon={pokemon2} isSelected />
                    ) : (
                      <div className="empty-slot">
                        <span className="empty-slot-icon">?</span>
                        <span>Selecciona un Pokémon</span>
                      </div>
                    )}
                  </div>
                </div>

                {pokemon1 && pokemon2 && (
                  <div className="comparison-section" id="comparison-section">
                    <ExportButton pokemon1={pokemon1} pokemon2={pokemon2} />

                    <div className="comparison-grid">
                      <RadarChart pokemon1={pokemon1} pokemon2={pokemon2} />
                      <ComparisonPanel pokemon1={pokemon1} pokemon2={pokemon2} />
                    </div>

                    <TypeComparison pokemon1={pokemon1} pokemon2={pokemon2} />
                  </div>
                )}

                {pokemon1 && (
                  <div className="evolution-section">
                    <EvolutionChain
                      pokemon={pokemon1}
                      evolutionChain={pokemon1.evolutionChain}
                    />
                  </div>
                )}

                {pokemon2 && pokemon2 !== pokemon1 && (
                  <div className="evolution-section">
                    <EvolutionChain
                      pokemon={pokemon2}
                      evolutionChain={pokemon2.evolutionChain}
                    />
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {activeTab === 'dashboard' && (
          <Dashboard onSelectPokemon={handleSelectFromDashboard} />
        )}

        {activeTab === 'favorites' && (
          <div className="favorites-page">
            <div className="favorites-page-header">
              <h2>★ Mis Pokémon Favoritos</h2>
              <span className="favorites-count-badge">{favorites.length} favoritos</span>
            </div>
            {favorites.length > 0 ? (
              <div className="favorites-page-grid">
                {favorites.map(pokemon => (
                  <div
                    key={pokemon.id}
                    className="favorites-page-item"
                    onClick={() => handleSelectFromFavorites(pokemon)}
                  >
                    <img
                      src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`}
                      alt={pokemon.name}
                      className="favorites-page-sprite"
                      loading="lazy"
                    />
                    <span className="favorites-page-id">#{String(pokemon.id).padStart(3, '0')}</span>
                    <span className="favorites-page-name">{pokemon.name}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="favorites-page-empty">
                <span className="empty-fav-icon">★</span>
                <h3>No hay favoritos aún</h3>
                <p>Busca Pokémon en Comparar o Explorar y agrégalos a tus favoritos</p>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Datos proporcionados por <a href="https://pokeapi.co/" target="_blank" rel="noopener noreferrer">PokéAPI</a> · StartDex © 2026</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <PokemonProvider>
      <AppContent />
    </PokemonProvider>
  );
}

export default App;
