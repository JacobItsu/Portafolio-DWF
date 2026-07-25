import { useState, useCallback } from 'react';
import { getFullPokemonData, searchPokemon } from '../api/pokemonApi';

export function usePokemon() {
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPokemon = useCallback(async (nameOrId) => {
    setLoading(true);
    setError(null);

    try {
      const data = await getFullPokemonData(nameOrId);
      setPokemon(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const search = useCallback(async (query, limit = 20) => {
    if (!query || query.length < 2) return [];

    try {
      const results = await searchPokemon(query, limit);
      return results;
    } catch (err) {
      console.error('Search error:', err);
      return [];
    }
  }, []);

  const clearPokemon = useCallback(() => {
    setPokemon(null);
    setError(null);
  }, []);

  return {
    pokemon,
    loading,
    error,
    fetchPokemon,
    search,
    clearPokemon
  };
}

export default usePokemon;
