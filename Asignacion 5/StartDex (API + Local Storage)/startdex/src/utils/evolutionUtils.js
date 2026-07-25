export function parseEvolutionChain(chainData) {
  if (!chainData?.chain) return [];

  const evolutions = [];
  const traverse = (link, stage = 0) => {
    const pokemonName = link.species.name;
    const pokemonId = extractIdFromUrl(link.species.url);

    const details = link.evolution_details?.[0] || null;

    evolutions.push({
      name: pokemonName,
      id: pokemonId,
      stage,
      details: details ? formatEvolutionDetails(details) : null,
      isBaby: link.is_baby
    });

    if (link.evolves_to && link.evolves_to.length > 0) {
      link.evolves_to.forEach(evolution => {
        traverse(evolution, stage + 1);
      });
    }
  };

  traverse(chainData.chain);
  return evolutions;
}

export function extractIdFromUrl(url) {
  if (!url) return null;
  const matches = url.match(/\/(\d+)\/?$/);
  return matches ? parseInt(matches[1]) : null;
}

export function formatEvolutionDetails(details) {
  if (!details) return null;

  const conditions = [];

  if (details.min_level) {
    conditions.push(`Nivel ${details.min_level}`);
  }

  if (details.item) {
    conditions.push(`Usar ${formatName(details.item.name)}`);
  }

  if (details.held_item) {
    conditions.push(`Equipar ${formatName(details.held_item.name)}`);
  }

  if (details.trigger?.name === 'trade') {
    conditions.push('Intercambio');
    if (details.trade_species) {
      conditions.push(`con ${formatName(details.trade_species.name)}`);
    }
  }

  if (details.known_move) {
    conditions.push(`Conocer ${formatName(details.known_move.name)}`);
  }

  if (details.known_move_type) {
    conditions.push(`Conocer movimiento ${formatName(details.known_move_type.name)}`);
  }

  if (details.location) {
    conditions.push(`En ${formatName(details.location.name)}`);
  }

  if (details.min_happiness) {
    conditions.push(`Felicidad ≥ ${details.min_happiness}`);
  }

  if (details.min_affection) {
    conditions.push(`Afecto ≥ ${details.min_affection}`);
  }

  if (details.time_of_day) {
    conditions.push(`Durante ${details.time_of_day}`);
  }

  if (details.relative_physical_stats !== null && details.relative_physical_stats !== undefined) {
    if (details.relative_physical_stats === 1) {
      conditions.push('ATK > DEF');
    } else if (details.relative_physical_stats === -1) {
      conditions.push('ATK < DEF');
    } else {
      conditions.push('ATK = DEF');
    }
  }

  if (details.needs_overworld_rain) {
    conditions.push('Bajo la lluvia');
  }

  if (details.party_species) {
    conditions.push(`Con ${formatName(details.party_species.name)} en el equipo`);
  }

  if (details.party_type) {
    conditions.push(`Con tipo ${formatName(details.party_type.name)} en el equipo`);
  }

  if (details.turn_upside_down) {
    conditions.push('Girar la consola');
  }

  return conditions.length > 0 ? conditions.join(', ') : null;
}

export function formatName(name) {
  if (!name) return '';
  return name
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function getEvolutionStages(evolutions) {
  const stages = {};
  evolutions.forEach(evo => {
    if (!stages[evo.stage]) {
      stages[evo.stage] = [];
    }
    stages[evo.stage].push(evo);
  });
  return stages;
}

export function getEvolutionByStage(evolutions, stage) {
  return evolutions.filter(evo => evo.stage === stage);
}

export function getBasicEvolution(evolutions) {
  return evolutions.find(evo => evo.stage === 0);
}

export function getFinalEvolution(evolutions) {
  const maxStage = Math.max(...evolutions.map(evo => evo.stage));
  return evolutions.filter(evo => evo.stage === maxStage);
}

export function countStages(evolutions) {
  if (evolutions.length === 0) return 0;
  return Math.max(...evolutions.map(evo => evo.stage)) + 1;
}

export function hasEvolution(evolutions) {
  return evolutions.length > 1;
}

export function getPreEvolution(evolutions, pokemonName) {
  const current = evolutions.find(evo => evo.name === pokemonName);
  if (!current || current.stage === 0) return null;
  return evolutions.find(evo => evo.stage === current.stage - 1);
}

export function getNextEvolution(evolutions, pokemonName) {
  const current = evolutions.find(evo => evo.name === pokemonName);
  if (!current) return null;
  return evolutions.filter(evo => evo.stage === current.stage + 1);
}
