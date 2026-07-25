import { useState, useEffect, useRef, useCallback } from 'react';
import { usePokemonContext } from '../../context/PokemonContext';
import './SearchBar.css';

function SearchBar({ slot = 1, placeholder = 'Buscar Pokémon...' }) {
  const [query, setQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef(null);
  const resultsRef = useRef(null);
  const { searchPokemons, searchResults, fetchPokemon, loading } = usePokemonContext();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (resultsRef.current && !resultsRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = useCallback(async (value) => {
    setQuery(value);
    setSelectedIndex(-1);

    if (value.length >= 2) {
      await searchPokemons(value);
      setShowResults(true);
    } else {
      setShowResults(false);
    }
  }, [searchPokemons]);

  const handleSelect = useCallback(async (pokemon) => {
    setQuery(pokemon.name);
    setShowResults(false);
    await fetchPokemon(pokemon.name, slot);
  }, [fetchPokemon, slot]);

  const handleKeyDown = useCallback((e) => {
    if (!showResults || searchResults.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev =>
          prev < searchResults.length - 1 ? prev + 1 : 0
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev =>
          prev > 0 ? prev - 1 : searchResults.length - 1
        );
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && selectedIndex < searchResults.length) {
          handleSelect(searchResults[selectedIndex]);
        }
        break;
      case 'Escape':
        setShowResults(false);
        break;
    }
  }, [showResults, searchResults, selectedIndex, handleSelect]);

  const formatPokemonName = (name) => {
    return name
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const extractIdFromUrl = (url) => {
    const matches = url.match(/\/(\d+)\/?$/);
    return matches ? parseInt(matches[1]) : null;
  };

  return (
    <div className="search-bar-container" ref={resultsRef}>
      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input
          ref={inputRef}
          type="text"
          className="search-input"
          placeholder={placeholder}
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => query.length >= 2 && setShowResults(true)}
          onKeyDown={handleKeyDown}
          disabled={loading}
        />
        {loading && <span className="search-spinner"></span>}
        {query && !loading && (
          <button
            className="search-clear"
            onClick={() => {
              setQuery('');
              setShowResults(false);
            }}
          >
            ×
          </button>
        )}
      </div>

      {showResults && searchResults.length > 0 && (
        <div className="search-results">
          {searchResults.map((pokemon, index) => {
            const id = extractIdFromUrl(pokemon.url);
            return (
              <div
                key={pokemon.name}
                className={`search-result-item ${index === selectedIndex ? 'selected' : ''}`}
                onClick={() => handleSelect(pokemon)}
              >
                <img
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`}
                  alt={pokemon.name}
                  className="search-result-sprite"
                  loading="lazy"
                />
                <span className="search-result-id">#{String(id).padStart(3, '0')}</span>
                <span className="search-result-name">{formatPokemonName(pokemon.name)}</span>
              </div>
            );
          })}
        </div>
      )}

      {showResults && searchResults.length === 0 && query.length >= 2 && (
        <div className="search-results">
          <div className="search-no-results">No se encontraron resultados</div>
        </div>
      )}
    </div>
  );
}

export default SearchBar;
