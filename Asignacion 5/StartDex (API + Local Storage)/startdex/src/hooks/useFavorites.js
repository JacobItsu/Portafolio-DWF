import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'startdex-favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = useCallback((pokemon) => {
    setFavorites(prev => {
      if (prev.some(f => f.id === pokemon.id)) {
        return prev;
      }
      const spriteUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`;
      return [...prev, {
        id: pokemon.id,
        name: pokemon.name,
        sprite: spriteUrl,
        types: pokemon.types?.map(t => t.type.name) || []
      }];
    });
  }, []);

  const removeFavorite = useCallback((pokemonId) => {
    setFavorites(prev => prev.filter(f => f.id !== pokemonId));
  }, []);

  const toggleFavorite = useCallback((pokemon) => {
    setFavorites(prev => {
      const exists = prev.some(f => f.id === pokemon.id);
      if (exists) {
        return prev.filter(f => f.id !== pokemon.id);
      }
      const spriteUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`;
      return [...prev, {
        id: pokemon.id,
        name: pokemon.name,
        sprite: spriteUrl,
        types: pokemon.types?.map(t => t.type.name) || []
      }];
    });
  }, []);

  const isFavorite = useCallback((pokemonId) => {
    return favorites.some(f => f.id === pokemonId);
  }, [favorites]);

  const clearFavorites = useCallback(() => {
    setFavorites([]);
  }, []);

  return {
    favorites,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
    clearFavorites,
    count: favorites.length
  };
}

export default useFavorites;
