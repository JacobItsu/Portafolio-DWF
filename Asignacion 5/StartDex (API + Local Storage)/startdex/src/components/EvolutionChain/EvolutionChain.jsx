import { useMemo } from 'react';
import { TYPE_COLORS } from '../../api/typeApi';
import './EvolutionChain.css';

function EvolutionChain({ pokemon, evolutionChain }) {
  const evolutionData = useMemo(() => {
    if (!evolutionChain || evolutionChain.length === 0) return null;

    const stages = {};
    evolutionChain.forEach(evo => {
      if (!stages[evo.stage]) {
        stages[evo.stage] = [];
      }
      stages[evo.stage].push(evo);
    });

    return {
      stages,
      stageCount: Object.keys(stages).length,
      currentPokemon: evolutionChain.find(evo =>
        evo.name.toLowerCase() === pokemon?.name?.toLowerCase()
      )
    };
  }, [evolutionChain, pokemon]);

  if (!evolutionData || evolutionData.stageCount <= 1) {
    return (
      <div className="evolution-chain-container">
        <div className="evolution-header">
          <h3>Cadena Evolutiva</h3>
        </div>
        <div className="evolution-no-evolution">
          <span className="evolution-no-icon">🔄</span>
          <p>Este Pokémon no evoluciona</p>
        </div>
      </div>
    );
  }

  const getSpriteUrl = (id) => {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
  };

  return (
    <div className="evolution-chain-container">
      <div className="evolution-header">
        <h3>Cadena Evolutiva</h3>
      </div>
      <div className="evolution-chain">
        {Object.entries(evolutionData.stages).map(([stage, pokemonList], stageIndex) => (
          <div key={stage} className="evolution-stage">
            {stageIndex > 0 && (
              <div className="evolution-arrow">
                <span className="arrow-icon">→</span>
              </div>
            )}
            <div className="evolution-stage-pokemon">
              {pokemonList.map(evo => (
                <div
                  key={evo.name}
                  className={`evolution-pokemon ${evo.name.toLowerCase() === pokemon?.name?.toLowerCase() ? 'current' : ''}`}
                >
                  <div className="evolution-pokemon-image">
                    <img
                      src={getSpriteUrl(evo.id)}
                      alt={evo.name}
                      className="evolution-sprite"
                      loading="lazy"
                    />
                    {evo.isBaby && <span className="baby-badge">Bebé</span>}
                  </div>
                  <span className="evolution-pokemon-name">{evo.name}</span>
                  {evo.details && (
                    <div className="evolution-details">
                      <span className="evolution-condition">{evo.details}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EvolutionChain;
