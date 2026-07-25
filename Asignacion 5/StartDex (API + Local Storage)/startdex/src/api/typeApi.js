const BASE_URL = 'https://pokeapi.co/api/v2';

const typeCache = new Map();
const CACHE_DURATION = 1000 * 60 * 60;

function isCacheValid(entry) {
  return Date.now() - entry.timestamp < CACHE_DURATION;
}

async function fetchWithTypeCache(url) {
  const cached = typeCache.get(url);
  if (cached && isCacheValid(cached)) {
    return cached.data;
  }

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Type API Error: ${response.status}`);
  }
  const data = await response.json();
  typeCache.set(url, { data, timestamp: Date.now() });
  return data;
}

export async function getTypeByName(name) {
  return fetchWithTypeCache(`${BASE_URL}/type/${name.toLowerCase()}`);
}

export async function getAllTypes() {
  return fetchWithTypeCache(`${BASE_URL}/type`);
}

export function getDamageRelations(typeData) {
  if (!typeData?.damage_relations) return null;
  return typeData.damage_relations;
}

export function calculateTypeEffectiveness(attackType, defenseTypes) {
  const effectiveness = {
    double_damage_from: [],
    half_damage_from: [],
    no_damage_from: [],
    double_damage_to: [],
    half_damage_to: [],
    no_damage_to: []
  };

  defenseTypes.forEach(defType => {
    const relations = defType.damage_relations;
    if (!relations) return;

    effectiveness.double_damage_from.push(...relations.double_damage_from);
    effectiveness.half_damage_from.push(...relations.half_damage_from);
    effectiveness.no_damage_from.push(...relations.no_damage_from);
  });

  return effectiveness;
}

export function getMatchupScore(attackTypes, defenseTypes) {
  let score = 0;

  attackTypes.forEach(atkType => {
    defenseTypes.forEach(defType => {
      const relations = defType.damage_relations;
      if (!relations) return;

      const typeName = typeof atkType === 'string' ? atkType : atkType.name;

      if (relations.double_damage_from.some(t => t.name === typeName)) {
        score += 2;
      } else if (relations.half_damage_from.some(t => t.name === typeName)) {
        score -= 1;
      } else if (relations.no_damage_from.some(t => t.name === typeName)) {
        score -= 3;
      }
    });
  });

  return score;
}

export function compareTypeMatchups(pokemon1Types, pokemon2Types) {
  const p1Score = getMatchupScore(pokemon1Types, pokemon2Types);
  const p2Score = getMatchupScore(pokemon2Types, pokemon1Types);

  return {
    pokemon1Advantage: p1Score > p2Score,
    pokemon2Advantage: p2Score > p1Score,
    pokemon1Score: p1Score,
    pokemon2Score: p2Score,
    difference: Math.abs(p1Score - p2Score),
    isEven: p1Score === p2Score
  };
}

export const TYPE_COLORS = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  electric: '#F8D030',
  grass: '#78C850',
  ice: '#98D8D8',
  fighting: '#C03028',
  poison: '#A040A0',
  ground: '#E0C068',
  flying: '#A890F0',
  psychic: '#F85888',
  bug: '#A8B820',
  rock: '#B8A038',
  ghost: '#705898',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  fairy: '#EE99AC'
};

export const TYPE_NAMES_ES = {
  normal: 'Normal',
  fire: 'Fuego',
  water: 'Agua',
  electric: 'Eléctrico',
  grass: 'Planta',
  ice: 'Hielo',
  fighting: 'Lucha',
  poison: 'Veneno',
  ground: 'Tierra',
  flying: 'Volador',
  psychic: 'Psíquico',
  bug: 'Bicho',
  rock: 'Roca',
  ghost: 'Fantasma',
  dragon: 'Dragón',
  dark: 'Siniestro',
  steel: 'Acero',
  fairy: 'Hada'
};
