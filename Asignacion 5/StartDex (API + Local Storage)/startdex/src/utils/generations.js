export const GENERATIONS = [
  {
    id: 1,
    name: 'generation-i',
    displayName: 'Generación I',
    region: 'Kanto',
    games: ['Red', 'Blue', 'Yellow'],
    startId: 1,
    endId: 151,
    color: '#FF0000'
  },
  {
    id: 2,
    name: 'generation-ii',
    displayName: 'Generación II',
    region: 'Johto',
    games: ['Gold', 'Silver', 'Crystal'],
    startId: 152,
    endId: 251,
    color: '#FFD700'
  },
  {
    id: 3,
    name: 'generation-iii',
    displayName: 'Generación III',
    region: 'Hoenn',
    games: ['Ruby', 'Sapphire', 'Emerald'],
    startId: 252,
    endId: 386,
    color: '#00FF00'
  },
  {
    id: 4,
    name: 'generation-iv',
    displayName: 'Generación IV',
    region: 'Sinnoh',
    games: ['Diamond', 'Pearl', 'Platinum'],
    startId: 387,
    endId: 493,
    color: '#00CED1'
  },
  {
    id: 5,
    name: 'generation-v',
    displayName: 'Generación V',
    region: 'Unova',
    games: ['Black', 'White', 'Black 2', 'White 2'],
    startId: 494,
    endId: 649,
    color: '#000000'
  },
  {
    id: 6,
    name: 'generation-vi',
    displayName: 'Generación VI',
    region: 'Kalos',
    games: ['X', 'Y', 'Omega Ruby', 'Alpha Sapphire'],
    startId: 650,
    endId: 721,
    color: '#FF69B4'
  },
  {
    id: 7,
    name: 'generation-vii',
    displayName: 'Generación VII',
    region: 'Alola',
    games: ['Sun', 'Moon', 'Ultra Sun', 'Ultra Moon'],
    startId: 722,
    endId: 809,
    color: '#FF8C00'
  },
  {
    id: 8,
    name: 'generation-viii',
    displayName: 'Generación VIII',
    region: 'Galar',
    games: ['Sword', 'Shield', 'Legends: Arceus'],
    startId: 810,
    endId: 905,
    color: '#4169E1'
  },
  {
    id: 9,
    name: 'generation-ix',
    displayName: 'Generación IX',
    region: 'Paldea',
    games: ['Scarlet', 'Violet'],
    startId: 906,
    endId: 1025,
    color: '#8B0000'
  }
];

export function getGenerationById(id) {
  return GENERATIONS.find(gen => gen.id === id);
}

export function getGenerationByName(name) {
  return GENERATIONS.find(gen => gen.name === name);
}

export function getGenerationForPokemon(pokemonId) {
  return GENERATIONS.find(gen =>
    pokemonId >= gen.startId && pokemonId <= gen.endId
  );
}

export function getPokemonIdRange(generationId) {
  const gen = getGenerationById(generationId);
  if (!gen) return null;
  return { start: gen.startId, end: gen.endId };
}

export function getPokemonCountByGeneration(generationId) {
  const gen = getGenerationById(generationId);
  if (!gen) return 0;
  return gen.endId - gen.startId + 1;
}

export function isInGeneration(pokemonId, generationId) {
  const gen = getGenerationById(generationId);
  if (!gen) return false;
  return pokemonId >= gen.startId && pokemonId <= gen.endId;
}

export function getGenerationColor(generationId) {
  const gen = getGenerationById(generationId);
  return gen?.color || '#888888';
}

export function formatPokemonNumber(num) {
  return `#${String(num).padStart(3, '0')}`;
}
