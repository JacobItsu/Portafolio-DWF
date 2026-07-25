export const STAT_NAMES = {
  hp: 'HP',
  attack: 'Ataque',
  defense: 'Defensa',
  'special-attack': 'At. Esp',
  'special-defense': 'Def. Esp',
  speed: 'Velocidad'
};

export const STAT_ABBREVIATIONS = {
  hp: 'HP',
  attack: 'ATK',
  defense: 'DEF',
  'special-attack': 'SPA',
  'special-defense': 'SPD',
  speed: 'SPE'
};

export const STAT_COLORS = {
  hp: '#FF5959',
  attack: '#F5AC78',
  defense: '#FAE078',
  'special-attack': '#9DB7F5',
  'special-defense': '#A7DB8D',
  speed: '#FA92B2'
};

export const MAX_STAT = 255;

export function getStatsArray(pokemon) {
  if (!pokemon?.stats) return [];
  return pokemon.stats.map(stat => ({
    name: stat.stat.name,
    displayName: STAT_NAMES[stat.stat.name] || stat.stat.name,
    abbreviation: STAT_ABBREVIATIONS[stat.stat.name] || stat.stat.name.toUpperCase(),
    value: stat.base_stat,
    color: STAT_COLORS[stat.stat.name] || '#888888',
    percentage: (stat.base_stat / MAX_STAT) * 100
  }));
}

export function getStatValue(pokemon, statName) {
  if (!pokemon?.stats) return 0;
  const stat = pokemon.stats.find(s => s.stat.name === statName);
  return stat ? stat.base_stat : 0;
}

export function getTotalStats(pokemon) {
  if (!pokemon?.stats) return 0;
  return pokemon.stats.reduce((total, stat) => total + stat.base_stat, 0);
}

export function getStatComparison(pokemon1, pokemon2) {
  const stats = ['hp', 'attack', 'defense', 'special-attack', 'special-defense', 'speed'];
  const comparison = {};

  stats.forEach(stat => {
    const val1 = getStatValue(pokemon1, stat);
    const val2 = getStatValue(pokemon2, stat);
    comparison[stat] = {
      pokemon1: val1,
      pokemon2: val2,
      winner: val1 > val2 ? 1 : val2 > val1 ? 2 : 0,
      difference: Math.abs(val1 - val2)
    };
  });

  return comparison;
}

export function getWinnerByStats(pokemon1, pokemon2) {
  const total1 = getTotalStats(pokemon1);
  const total2 = getTotalStats(pokemon2);

  if (total1 > total2) return { winner: 1, difference: total1 - total2 };
  if (total2 > total1) return { winner: 2, difference: total2 - total1 };
  return { winner: 0, difference: 0 };
}

export function getStatRadarData(pokemon1, pokemon2) {
  const stats = ['hp', 'attack', 'defense', 'special-attack', 'special-defense', 'speed'];
  const labels = stats.map(s => STAT_ABBREVIATIONS[s]);

  return {
    labels,
    datasets: [
      {
        label: pokemon1?.name || 'Pokemon 1',
        data: stats.map(s => getStatValue(pokemon1, s)),
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        borderColor: 'rgba(255, 99, 132, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(255, 99, 132, 1)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(255, 99, 132, 1)'
      },
      {
        label: pokemon2?.name || 'Pokemon 2',
        data: stats.map(s => getStatValue(pokemon2, s)),
        backgroundColor: 'rgba(54, 162, 235, 0.2)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(54, 162, 235, 1)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(54, 162, 235, 1)'
      }
    ]
  };
}

export function capitalizeFirst(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function formatPokemonName(name) {
  if (!name) return '';
  return name
    .split('-')
    .map(word => capitalizeFirst(word))
    .join(' ');
}

export function padNumber(num, length = 3) {
  return String(num).padStart(length, '0');
}
