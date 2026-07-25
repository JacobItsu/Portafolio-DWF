import { createContext, useContext, useState, useCallback } from 'react';
import { getFullPokemonData, searchPokemon, getPokemonByGeneration } from '../api/pokemonApi';
import { getTypeByName, getDamageRelations, compareTypeMatchups } from '../api/typeApi';
import { parseEvolutionChain } from '../utils/evolutionUtils';
import { getStatsArray, getTotalStats, getStatComparison, getWinnerByStats } from '../utils/statCalculations';
import { GENERATIONS, isInGeneration } from '../utils/generations';

const PokemonContext = createContext();

export function PokemonProvider({ children }) {
  const [pokemon1, setPokemon1] = useState(null);
  const [pokemon2, setPokemon2] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchResults, setSearchResults] = useState([]);
  const [selectedGeneration, setSelectedGeneration] = useState(null);
  const [allPokemon, setAllPokemon] = useState([]);

  const fetchPokemon = useCallback(async (nameOrId, slot) => {
    setLoading(true);
    setError(null);

    try {
      const data = await getFullPokemonData(nameOrId);
      const evolutions = data.evolutionChain
        ? parseEvolutionChain(data.evolutionChain)
        : [];

      const pokemonData = {
        ...data.pokemon,
        species: data.species,
        evolutionChain: evolutions,
        typesData: data.types,
        statsArray: getStatsArray(data.pokemon),
        totalStats: getTotalStats(data.pokemon)
      };

      if (slot === 1) {
        setPokemon1(pokemonData);
      } else {
        setPokemon2(pokemonData);
      }

      return pokemonData;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearSelection = useCallback((slot) => {
    if (slot === 1) setPokemon1(null);
    else if (slot === 2) setPokemon2(null);
    else {
      setPokemon1(null);
      setPokemon2(null);
    }
  }, []);

  const searchPokemons = useCallback(async (query) => {
    if (!query || query.length < 2) {
      setSearchResults([]);
      return [];
    }

    try {
      const results = await searchPokemon(query, 20);

      let filtered = results;
      if (selectedGeneration) {
        const gen = GENERATIONS.find(g => g.id === selectedGeneration);
        if (gen) {
          filtered = results.filter(p => {
            const idMatch = p.url.match(/\/(\d+)\/?$/);
            if (idMatch) {
              const id = parseInt(idMatch[1]);
              return id >= gen.startId && id <= gen.endId;
            }
            return true;
          });
        }
      }

      setSearchResults(filtered);
      return filtered;
    } catch (err) {
      console.error('Search error:', err);
      return [];
    }
  }, [selectedGeneration]);

  const comparison = (() => {
    if (!pokemon1 || !pokemon2) return null;

    const statComparison = getStatComparison(pokemon1, pokemon2);
    const winnerResult = getWinnerByStats(pokemon1, pokemon2);

    const p1Types = pokemon1.types.map(t => t.type.name);
    const p2Types = pokemon2.types.map(t => t.type.name);

    let typeMatchup = null;
    try {
      typeMatchup = compareTypeMatchups(p1Types, p2Types);
    } catch (err) {
      console.error('Type comparison error:', err);
    }

    return {
      statComparison,
      totalWinner: winnerResult,
      typeMatchup,
      pokemon1Stats: pokemon1.statsArray,
      pokemon2Stats: pokemon2.statsArray,
      pokemon1Total: pokemon1.totalStats,
      pokemon2Total: pokemon2.totalStats
    };
  })();

  const value = {
    pokemon1,
    pokemon2,
    loading,
    error,
    searchResults,
    selectedGeneration,
    comparison,
    allPokemon,
    setSelectedGeneration,
    fetchPokemon,
    clearSelection,
    searchPokemons,
    setAllPokemon
  };

  return (
    <PokemonContext.Provider value={value}>
      {children}
    </PokemonContext.Provider>
  );
}

export function usePokemonContext() {
  const context = useContext(PokemonContext);
  if (!context) {
    throw new Error('usePokemonContext must be used within a PokemonProvider');
  }
  return context;
}

export default PokemonContext;
