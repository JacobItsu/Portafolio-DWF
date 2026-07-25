const BASE_URL = 'https://pokeapi.co/api/v2';

const cache = new Map();
const CACHE_DURATION = 1000 * 60 * 60;

function getCacheKey(url) {
  return url;
}

function isCacheValid(entry) {
  return Date.now() - entry.timestamp < CACHE_DURATION;
}

function setCache(url, data) {
  cache.set(getCacheKey(url), { data, timestamp: Date.now() });
}

function getCache(url) {
  const entry = cache.get(getCacheKey(url));
  if (entry && isCacheValid(entry)) {
    return entry.data;
  }
  cache.delete(getCacheKey(url));
  return null;
}

async function fetchWithCache(url) {
  const cached = getCache(url);
  if (cached) return cached;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }
  const data = await response.json();
  setCache(url, data);
  return data;
}

export async function getPokemonByNameOrId(nameOrId) {
  const id = typeof nameOrId === 'string' ? nameOrId.toLowerCase() : nameOrId;
  return fetchWithCache(`${BASE_URL}/pokemon/${id}`);
}

export async function getPokemonSpecies(nameOrId) {
  const id = typeof nameOrId === 'string' ? nameOrId.toLowerCase() : nameOrId;
  return fetchWithCache(`${BASE_URL}/pokemon-species/${id}`);
}

export async function getEvolutionChain(chainId) {
  return fetchWithCache(`${BASE_URL}/evolution-chain/${chainId}`);
}

export async function getPokemonList(limit = 1025, offset = 0) {
  return fetchWithCache(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
}

export async function searchPokemon(query, limit = 20) {
  const data = await getPokemonList(1025, 0);
  const filtered = data.results.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );
  return filtered.slice(0, limit);
}

export async function getPokemonByGeneration(generationId) {
  return fetchWithCache(`${BASE_URL}/generation/${generationId}`);
}

export async function getFullPokemonData(nameOrId) {
  const [pokemon, species] = await Promise.all([
    getPokemonByNameOrId(nameOrId),
    getPokemonSpecies(nameOrId)
  ]);

  let evolutionChain = null;
  if (species.evolution_chain?.url) {
    const chainId = species.evolution_chain.url.split('/').filter(Boolean).pop();
    evolutionChain = await getEvolutionChain(chainId);
  }

  const typePromises = pokemon.types.map(t =>
    fetchWithCache(t.type.url)
  );
  const typeData = await Promise.all(typePromises);

  return {
    pokemon,
    species,
    evolutionChain,
    types: typeData
  };
}

export function getSpriteUrl(pokemon, variant = 'default') {
  if (!pokemon?.sprites) return '';

  const spriteMap = {
    default: pokemon.sprites.other?.['official-artwork']?.front_default
      || pokemon.sprites.front_default,
    shiny: pokemon.sprites.other?.['official-artwork']?.front_shiny
      || pokemon.sprites.front_shiny,
    back: pokemon.sprites.back_default,
    dream_world: pokemon.sprites.other?.dream_world?.front_default
  };

  return spriteMap[variant] || spriteMap.default;
}

export function getPokemonIdFromUrl(url) {
  const matches = url.match(/\/(\d+)\/?$/);
  return matches ? parseInt(matches[1]) : null;
}
