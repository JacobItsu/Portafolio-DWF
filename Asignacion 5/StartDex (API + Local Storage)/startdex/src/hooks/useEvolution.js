import { useState, useCallback } from 'react';
import { getEvolutionChain } from '../api/pokemonApi';
import { parseEvolutionChain, getEvolutionStages, countStages, hasEvolution } from '../utils/evolutionUtils';

export function useEvolution() {
  const [evolutionData, setEvolutionData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchEvolutionChain = useCallback(async (chainId) => {
    setLoading(true);
    setError(null);

    try {
      const data = await getEvolutionChain(chainId);
      const parsed = parseEvolutionChain(data);

      setEvolutionData({
        raw: data,
        parsed,
        stages: getEvolutionStages(parsed),
        stageCount: countStages(parsed),
        hasEvolution: hasEvolution(parsed)
      });

      return parsed;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getEvolutionForPokemon = useCallback((pokemonName, evolutions) => {
    if (!evolutions || !pokemonName) return null;
    return evolutions.find(evo =>
      evo.name.toLowerCase() === pokemonName.toLowerCase()
    );
  }, []);

  const getEvolutionLine = useCallback((pokemonName, evolutions) => {
    if (!evolutions || !pokemonName) return [];

    const current = evolutions.find(evo =>
      evo.name.toLowerCase() === pokemonName.toLowerCase()
    );

    if (!current) return [];

    const line = [];
    const stage = current.stage;

    for (let i = 0; i <= stage; i++) {
      const stageEvos = evolutions.filter(evo => evo.stage === i);
      line.push(...stageEvos);
    }

    const maxStage = Math.max(...evolutions.map(evo => evo.stage));
    for (let i = stage + 1; i <= maxStage; i++) {
      const stageEvos = evolutions.filter(evo => evo.stage === i);
      line.push(...stageEvos);
    }

    return line;
  }, []);

  const clearEvolutionData = useCallback(() => {
    setEvolutionData(null);
    setError(null);
  }, []);

  return {
    evolutionData,
    loading,
    error,
    fetchEvolutionChain,
    getEvolutionForPokemon,
    getEvolutionLine,
    clearEvolutionData
  };
}

export default useEvolution;
