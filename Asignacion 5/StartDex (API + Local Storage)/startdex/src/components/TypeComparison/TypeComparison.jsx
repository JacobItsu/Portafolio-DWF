import { useMemo } from 'react';
import { TYPE_COLORS, TYPE_NAMES_ES } from '../../api/typeApi';
import { getDefensiveMatchup } from '../../utils/typeChart';
import './TypeComparison.css';

function TypeComparison({ pokemon1, pokemon2 }) {
  const matchupData = useMemo(() => {
    if (!pokemon1 || !pokemon2) return null;

    const p1Types = pokemon1.types?.map(t => t.type.name) || [];
    const p2Types = pokemon2.types?.map(t => t.type.name) || [];

    const p1Defensive = getDefensiveMatchup(p1Types);
    const p2Defensive = getDefensiveMatchup(p2Types);

    const p1SuperEffectiveAgainst = [];
    const p2SuperEffectiveAgainst = [];

    const allTypes = Object.keys(TYPE_COLORS);

    allTypes.forEach(atkType => {
      const p1Mult = calculateMultiplier(atkType, p1Types);
      const p2Mult = calculateMultiplier(atkType, p2Types);

      if (p1Mult > 1) p1SuperEffectiveAgainst.push({ type: atkType, multiplier: p1Mult });
      if (p2Mult > 1) p2SuperEffectiveAgainst.push({ type: atkType, multiplier: p2Mult });
    });

    return {
      p1Types,
      p2Types,
      p1Defensive,
      p2Defensive,
      p1SuperEffectiveAgainst,
      p2SuperEffectiveAgainst
    };
  }, [pokemon1, pokemon2]);

  function calculateMultiplier(atkType, defTypes) {
    let multiplier = 1;
    const typeChart = {
      normal: { weak: ['fighting'], immune: ['ghost'] },
      fire: { weak: ['water', 'ground', 'rock'], resistant: ['fire', 'grass', 'ice', 'bug', 'steel', 'fairy'] },
      water: { weak: ['electric', 'grass'], resistant: ['fire', 'water', 'ice', 'steel'] },
      electric: { weak: ['ground'], resistant: ['electric', 'flying', 'steel'] },
      grass: { weak: ['fire', 'ice', 'poison', 'flying', 'bug'], resistant: ['water', 'electric', 'grass', 'ground'] },
      ice: { weak: ['fire', 'fighting', 'rock', 'steel'], resistant: ['ice'] },
      fighting: { weak: ['flying', 'psychic', 'fairy'], resistant: ['bug', 'rock', 'dark'] },
      poison: { weak: ['ground', 'psychic'], resistant: ['grass', 'fighting', 'poison', 'bug', 'fairy'] },
      ground: { weak: ['water', 'grass', 'ice'], resistant: ['poison', 'rock'], immune: ['electric'] },
      flying: { weak: ['electric', 'ice', 'rock'], resistant: ['grass', 'fighting', 'bug'], immune: ['ground'] },
      psychic: { weak: ['bug', 'ghost', 'dark'], resistant: ['fighting', 'psychic'] },
      bug: { weak: ['fire', 'flying', 'rock'], resistant: ['grass', 'fighting', 'ground'] },
      rock: { weak: ['water', 'grass', 'fighting', 'ground', 'steel'], resistant: ['normal', 'fire', 'poison', 'flying'] },
      ghost: { weak: ['ghost', 'dark'], resistant: ['poison', 'bug'], immune: ['normal', 'fighting'] },
      dragon: { weak: ['ice', 'dragon', 'fairy'], resistant: ['fire', 'water', 'electric', 'grass'] },
      dark: { weak: ['fighting', 'bug', 'fairy'], resistant: ['ghost', 'dark'], immune: ['psychic'] },
      steel: { weak: ['fire', 'fighting', 'ground'], resistant: ['normal', 'grass', 'ice', 'flying', 'psychic', 'bug', 'rock', 'dragon', 'steel', 'fairy'], immune: ['poison'] },
      fairy: { weak: ['poison', 'steel'], resistant: ['fighting', 'bug', 'dark'], immune: ['dragon'] }
    };

    defTypes.forEach(defType => {
      const chart = typeChart[defType];
      if (!chart) return;

      if (chart.immune?.includes(atkType)) {
        multiplier *= 0;
      } else if (chart.weak?.includes(atkType)) {
        multiplier *= 2;
      } else if (chart.resistant?.includes(atkType)) {
        multiplier *= 0.5;
      }
    });

    return multiplier;
  }

  if (!pokemon1 || !pokemon2) {
    return (
      <div className="type-comparison-container empty">
        <div className="type-empty-state">
          <span className="type-empty-icon">⚔️</span>
          <p>Selecciona dos Pokémon para comparar sus tipos</p>
        </div>
      </div>
    );
  }

  return (
    <div className="type-comparison-container">
      <div className="type-comparison-header">
        <h3>Comparación de Tipos</h3>
      </div>

      <div className="type-comparison-content">
        <div className="type-matchup-visual">
          <div className="matchup-column">
            <div className="matchup-pokemon">
              <img
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon1.id}.png`}
                alt={pokemon1.name}
                className="matchup-sprite"
              />
              <span className="matchup-name">{pokemon1.name}</span>
            </div>
            <div className="type-badges">
              {matchupData?.p1Types.map(type => (
                <span
                  key={type}
                  className="type-badge-large"
                  style={{ backgroundColor: TYPE_COLORS[type] }}
                >
                  {TYPE_NAMES_ES[type] || type}
                </span>
              ))}
            </div>
          </div>

          <div className="matchup-vs">VS</div>

          <div className="matchup-column">
            <div className="matchup-pokemon">
              <img
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon2.id}.png`}
                alt={pokemon2.name}
                className="matchup-sprite"
              />
              <span className="matchup-name">{pokemon2.name}</span>
            </div>
            <div className="type-badges">
              {matchupData?.p2Types.map(type => (
                <span
                  key={type}
                  className="type-badge-large"
                  style={{ backgroundColor: TYPE_COLORS[type] }}
                >
                  {TYPE_NAMES_ES[type] || type}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="defensive-matchup-section">
          <h4>Defensa</h4>
          <div className="defensive-columns">
            <div className="defensive-column">
              <h5 className="defensive-pokemon-name">{pokemon1.name}</h5>
              <div className="matchup-list">
                {matchupData?.p1Defensive.weaknesses.length > 0 && (
                  <div className="matchup-group">
                    <span className="matchup-label weakness">Débil contra:</span>
                    <div className="matchup-types">
                      {matchupData.p1Defensive.weaknesses.map(w => (
                        <span
                          key={w.type}
                          className="matchup-type-badge weakness"
                          style={{ backgroundColor: TYPE_COLORS[w.type] }}
                        >
                          {TYPE_NAMES_ES[w.type]} ({w.multiplier}x)
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {matchupData?.p1Defensive.resistances.length > 0 && (
                  <div className="matchup-group">
                    <span className="matchup-label resistance">Resistente a:</span>
                    <div className="matchup-types">
                      {matchupData.p1Defensive.resistances.map(r => (
                        <span
                          key={r.type}
                          className="matchup-type-badge resistance"
                          style={{ backgroundColor: TYPE_COLORS[r.type] }}
                        >
                          {TYPE_NAMES_ES[r.type]} ({r.multiplier}x)
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {matchupData?.p1Defensive.immunities.length > 0 && (
                  <div className="matchup-group">
                    <span className="matchup-label immune">Inmune a:</span>
                    <div className="matchup-types">
                      {matchupData.p1Defensive.immunities.map(i => (
                        <span
                          key={i}
                          className="matchup-type-badge immune"
                          style={{ backgroundColor: TYPE_COLORS[i] }}
                        >
                          {TYPE_NAMES_ES[i]}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="defensive-column">
              <h5 className="defensive-pokemon-name">{pokemon2.name}</h5>
              <div className="matchup-list">
                {matchupData?.p2Defensive.weaknesses.length > 0 && (
                  <div className="matchup-group">
                    <span className="matchup-label weakness">Débil contra:</span>
                    <div className="matchup-types">
                      {matchupData.p2Defensive.weaknesses.map(w => (
                        <span
                          key={w.type}
                          className="matchup-type-badge weakness"
                          style={{ backgroundColor: TYPE_COLORS[w.type] }}
                        >
                          {TYPE_NAMES_ES[w.type]} ({w.multiplier}x)
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {matchupData?.p2Defensive.resistances.length > 0 && (
                  <div className="matchup-group">
                    <span className="matchup-label resistance">Resistente a:</span>
                    <div className="matchup-types">
                      {matchupData.p2Defensive.resistances.map(r => (
                        <span
                          key={r.type}
                          className="matchup-type-badge resistance"
                          style={{ backgroundColor: TYPE_COLORS[r.type] }}
                        >
                          {TYPE_NAMES_ES[r.type]} ({r.multiplier}x)
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {matchupData?.p2Defensive.immunities.length > 0 && (
                  <div className="matchup-group">
                    <span className="matchup-label immune">Inmune a:</span>
                    <div className="matchup-types">
                      {matchupData.p2Defensive.immunities.map(i => (
                        <span
                          key={i}
                          className="matchup-type-badge immune"
                          style={{ backgroundColor: TYPE_COLORS[i] }}
                        >
                          {TYPE_NAMES_ES[i]}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TypeComparison;
