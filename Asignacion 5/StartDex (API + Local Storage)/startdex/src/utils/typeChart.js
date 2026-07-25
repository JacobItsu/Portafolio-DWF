export const TYPE_CHART = {
  normal: { weak: ['fighting'], resistant: [], immune: ['ghost'] },
  fire: { weak: ['water', 'ground', 'rock'], resistant: ['fire', 'grass', 'ice', 'bug', 'steel', 'fairy'], immune: [] },
  water: { weak: ['electric', 'grass'], resistant: ['fire', 'water', 'ice', 'steel'], immune: [] },
  electric: { weak: ['ground'], resistant: ['electric', 'flying', 'steel'], immune: [] },
  grass: { weak: ['fire', 'ice', 'poison', 'flying', 'bug'], resistant: ['water', 'electric', 'grass', 'ground'], immune: [] },
  ice: { weak: ['fire', 'fighting', 'rock', 'steel'], resistant: ['ice'], immune: [] },
  fighting: { weak: ['flying', 'psychic', 'fairy'], resistant: ['bug', 'rock', 'dark'], immune: [] },
  poison: { weak: ['ground', 'psychic'], resistant: ['grass', 'fighting', 'poison', 'bug', 'fairy'], immune: [] },
  ground: { weak: ['water', 'grass', 'ice'], resistant: ['poison', 'rock'], immune: ['electric'] },
  flying: { weak: ['electric', 'ice', 'rock'], resistant: ['grass', 'fighting', 'bug'], immune: ['ground'] },
  psychic: { weak: ['bug', 'ghost', 'dark'], resistant: ['fighting', 'psychic'], immune: [] },
  bug: { weak: ['fire', 'flying', 'rock'], resistant: ['grass', 'fighting', 'ground'], immune: [] },
  rock: { weak: ['water', 'grass', 'fighting', 'ground', 'steel'], resistant: ['normal', 'fire', 'poison', 'flying'], immune: [] },
  ghost: { weak: ['ghost', 'dark'], resistant: ['poison', 'bug'], immune: ['normal', 'fighting'] },
  dragon: { weak: ['ice', 'dragon', 'fairy'], resistant: ['fire', 'water', 'electric', 'grass'], immune: [] },
  dark: { weak: ['fighting', 'bug', 'fairy'], resistant: ['ghost', 'dark'], immune: ['psychic'] },
  steel: { weak: ['fire', 'fighting', 'ground'], resistant: ['normal', 'grass', 'ice', 'flying', 'psychic', 'bug', 'rock', 'dragon', 'steel', 'fairy'], immune: ['poison'] },
  fairy: { weak: ['poison', 'steel'], resistant: ['fighting', 'bug', 'dark'], immune: ['dragon'] }
};

export function getTypeEffectiveness(attackType, defenseType) {
  const chart = TYPE_CHART[defenseType];
  if (!chart) return 1;

  if (chart.immune.includes(attackType)) return 0;
  if (chart.weak.includes(attackType)) return 2;
  if (chart.resistant.includes(attackType)) return 0.5;
  return 1;
}

export function calculateDualTypeEffectiveness(attackType, defenseTypes) {
  let multiplier = 1;
  defenseTypes.forEach(defType => {
    multiplier *= getTypeEffectiveness(attackType, defType);
  });
  return multiplier;
}

export function getFullMatchup(attackTypes, defenseTypes) {
  const allTypes = Object.keys(TYPE_CHART);
  const results = {};

  allTypes.forEach(atkType => {
    results[atkType] = calculateDualTypeEffectiveness(atkType, defenseTypes);
  });

  return results;
}

export function getSuperEffectiveMoves(attackTypes, defenseTypes) {
  const results = [];
  const allTypes = Object.keys(TYPE_CHART);

  allTypes.forEach(atkType => {
    const effectiveness = calculateDualTypeEffectiveness(atkType, defenseTypes);
    if (effectiveness > 1) {
      results.push({ type: atkType, multiplier: effectiveness });
    }
  });

  return results.sort((a, b) => b.multiplier - a.multiplier);
}

export function getNotVeryEffectiveMoves(attackTypes, defenseTypes) {
  const results = [];
  const allTypes = Object.keys(TYPE_CHART);

  allTypes.forEach(atkType => {
    const effectiveness = calculateDualTypeEffectiveness(atkType, defenseTypes);
    if (effectiveness < 1 && effectiveness > 0) {
      results.push({ type: atkType, multiplier: effectiveness });
    }
  });

  return results.sort((a, b) => a.multiplier - b.multiplier);
}

export function getImmunities(attackTypes, defenseTypes) {
  const results = [];
  const allTypes = Object.keys(TYPE_CHART);

  allTypes.forEach(atkType => {
    const effectiveness = calculateDualTypeEffectiveness(atkType, defenseTypes);
    if (effectiveness === 0) {
      results.push(atkType);
    }
  });

  return results;
}

export function getDefensiveMatchup(defenseTypes) {
  const results = {
    weaknesses: [],
    resistances: [],
    immunities: []
  };

  const allTypes = Object.keys(TYPE_CHART);

  allTypes.forEach(atkType => {
    const effectiveness = calculateDualTypeEffectiveness(atkType, defenseTypes);
    if (effectiveness > 1) {
      results.weaknesses.push({ type: atkType, multiplier: effectiveness });
    } else if (effectiveness < 1 && effectiveness > 0) {
      results.resistances.push({ type: atkType, multiplier: effectiveness });
    } else if (effectiveness === 0) {
      results.immunities.push(atkType);
    }
  });

  results.weaknesses.sort((a, b) => b.multiplier - a.multiplier);
  results.resistances.sort((a, b) => a.multiplier - b.multiplier);

  return results;
}
