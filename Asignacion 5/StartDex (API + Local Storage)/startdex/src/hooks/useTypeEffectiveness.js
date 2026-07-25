import { useState, useCallback } from 'react';
import { getTypeByName, getDamageRelations, compareTypeMatchups, TYPE_COLORS } from '../api/typeApi';
import { getDefensiveMatchup, getSuperEffectiveMoves, getNotVeryEffectiveMoves, getImmunities } from '../utils/typeChart';

export function useTypeEffectiveness() {
  const [typeData, setTypeData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTypeData = useCallback(async (typeName) => {
    setLoading(true);
    setError(null);

    try {
      const data = await getTypeByName(typeName);
      setTypeData(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getDefensiveProfile = useCallback((types) => {
    if (!types || types.length === 0) return null;
    return getDefensiveMatchup(types);
  }, []);

  const getOffensiveProfile = useCallback((types) => {
    if (!types || types.length === 0) return null;

    const allTypes = Object.keys(TYPE_COLORS);
    const results = {};

    allTypes.forEach(atkType => {
      let multiplier = 1;
      types.forEach(defType => {
        if (defType.weak?.includes(atkType)) multiplier *= 2;
        if (defType.resistant?.includes(atkType)) multiplier *= 0.5;
        if (defType.immune?.includes(atkType)) multiplier *= 0;
      });
      results[atkType] = multiplier;
    });

    return results;
  }, []);

  const compareTypes = useCallback((pokemon1Types, pokemon2Types) => {
    const p1TypeNames = pokemon1Types.map(t => typeof t === 'string' ? t : t.name);
    const p2TypeNames = pokemon2Types.map(t => typeof t === 'string' ? t : t.name);

    const p1Names = p1TypeNames.join(', ');
    const p2Names = p2TypeNames.join(', ');

    return compareTypeMatchups(
      p1TypeNames.map(name => ({ name })),
      p2TypeNames.map(name => ({ name }))
    );
  }, []);

  const getSuperEffective = useCallback((types) => {
    if (!types || types.length === 0) return [];
    const typeNames = types.map(t => typeof t === 'string' ? t : t.name);
    return getSuperEffectiveMoves(typeNames, typeNames);
  }, []);

  const getResistances = useCallback((types) => {
    if (!types || types.length === 0) return [];
    const typeNames = types.map(t => typeof t === 'string' ? t : t.name);
    return getNotVeryEffectiveMoves(typeNames, typeNames);
  }, []);

  const getImmunityTypes = useCallback((types) => {
    if (!types || types.length === 0) return [];
    const typeNames = types.map(t => typeof t === 'string' ? t : t.name);
    return getImmunities(typeNames, typeNames);
  }, []);

  const clearTypeData = useCallback(() => {
    setTypeData(null);
    setError(null);
  }, []);

  return {
    typeData,
    loading,
    error,
    fetchTypeData,
    getDefensiveProfile,
    getOffensiveProfile,
    compareTypes,
    getSuperEffective,
    getResistances,
    getImmunityTypes,
    clearTypeData,
    TYPE_COLORS
  };
}

export default useTypeEffectiveness;
