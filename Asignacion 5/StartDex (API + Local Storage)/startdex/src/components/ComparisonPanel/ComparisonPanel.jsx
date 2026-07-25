import { useMemo } from 'react';
import { getStatsArray, getTotalStats, STAT_NAMES, STAT_COLORS } from '../../utils/statCalculations';
import { TYPE_COLORS, TYPE_NAMES_ES } from '../../api/typeApi';
import './ComparisonPanel.css';

function ComparisonPanel({ pokemon1, pokemon2 }) {
  const comparison = useMemo(() => {
    if (!pokemon1 || !pokemon2) return null;

    const stats1 = pokemon1.statsArray || getStatsArray(pokemon1);
    const stats2 = pokemon2.statsArray || getStatsArray(pokemon2);
    const total1 = pokemon1.totalStats || getTotalStats(pokemon1);
    const total2 = pokemon2.totalStats || getTotalStats(pokemon2);

    const statComparison = stats1.map((stat, index) => ({
      name: stat.name,
      displayName: stat.displayName || STAT_NAMES[stat.name],
      abbreviation: stat.abbreviation,
      color: stat.color || STAT_COLORS[stat.name],
      value1: stat.value,
      value2: stats2[index]?.value || 0,
      winner: stat.value > (stats2[index]?.value || 0) ? 1 :
        (stats2[index]?.value || 0) > stat.value ? 2 : 0,
      difference: Math.abs(stat.value - (stats2[index]?.value || 0))
    }));

    const totalWinner = total1 > total2 ? 1 : total2 > total1 ? 2 : 0;

    return {
      statComparison,
      total1,
      total2,
      totalWinner
    };
  }, [pokemon1, pokemon2]);

  if (!pokemon1 || !pokemon2) {
    return (
      <div className="comparison-panel-container empty">
        <div className="comparison-empty-state">
          <span className="comparison-empty-icon">⚖️</span>
          <p>Selecciona dos Pokémon para comparar</p>
        </div>
      </div>
    );
  }

  return (
    <div className="comparison-panel-container">
      <div className="comparison-header">
        <h3>Comparación de Estadísticas</h3>
      </div>

      <div className="comparison-headers">
        <div className="comparison-pokemon-header">
          <img
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon1.id}.png`}
            alt={pokemon1.name}
            className="comparison-sprite"
          />
          <span className="comparison-name">{pokemon1.name}</span>
        </div>
        <div className="comparison-stat-label-header">Stat</div>
        <div className="comparison-pokemon-header">
          <img
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon2.id}.png`}
            alt={pokemon2.name}
            className="comparison-sprite"
          />
          <span className="comparison-name">{pokemon2.name}</span>
        </div>
      </div>

      <div className="comparison-stats">
        {comparison?.statComparison.map(stat => (
          <div key={stat.name} className="comparison-stat-row">
            <div className={`comparison-stat-value ${stat.winner === 1 ? 'winner' : ''}`}>
              {stat.value1}
            </div>
            <div className="comparison-stat-info">
              <span className="comparison-stat-name">{stat.displayName}</span>
              <div className="comparison-stat-bar-container">
                <div
                  className="comparison-stat-bar left"
                  style={{
                    width: `${(stat.value1 / 255) * 100}%`,
                    backgroundColor: stat.winner === 1 ? stat.color : 'var(--text-secondary)'
                  }}
                ></div>
                <div
                  className="comparison-stat-bar right"
                  style={{
                    width: `${(stat.value2 / 255) * 100}%`,
                    backgroundColor: stat.winner === 2 ? stat.color : 'var(--text-secondary)'
                  }}
                ></div>
              </div>
              {stat.difference > 0 && (
                <span className="comparison-stat-difference">
                  ±{stat.difference}
                </span>
              )}
            </div>
            <div className={`comparison-stat-value ${stat.winner === 2 ? 'winner' : ''}`}>
              {stat.value2}
            </div>
          </div>
        ))}
      </div>

      <div className="comparison-total">
        <div className={`total-value ${comparison?.totalWinner === 1 ? 'winner' : ''}`}>
          {comparison?.total1}
        </div>
        <div className="total-label">Total</div>
        <div className={`total-value ${comparison?.totalWinner === 2 ? 'winner' : ''}`}>
          {comparison?.total2}
        </div>
      </div>
    </div>
  );
}

export default ComparisonPanel;
