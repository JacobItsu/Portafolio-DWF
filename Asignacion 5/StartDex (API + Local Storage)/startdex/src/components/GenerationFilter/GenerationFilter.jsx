import { GENERATIONS } from '../../utils/generations';
import './GenerationFilter.css';

function GenerationFilter({ selectedGeneration, onGenerationChange }) {
  const handleGenerationClick = (genId) => {
    if (selectedGeneration === genId) {
      onGenerationChange(null);
    } else {
      onGenerationChange(genId);
    }
  };

  return (
    <div className="generation-filter-container">
      <div className="generation-filter-header">
        <h3>Filtrar por Generación</h3>
        {selectedGeneration && (
          <button
            className="clear-filter-btn"
            onClick={() => onGenerationChange(null)}
          >
            Limpiar filtro
          </button>
        )}
      </div>
      <div className="generation-buttons">
        {GENERATIONS.map(gen => (
          <button
            key={gen.id}
            className={`generation-button ${selectedGeneration === gen.id ? 'active' : ''}`}
            onClick={() => handleGenerationClick(gen.id)}
            style={{
              '--gen-color': gen.color,
              '--gen-color-light': `${gen.color}33`
            }}
          >
            <span className="gen-number">{gen.id}</span>
            <span className="gen-region">{gen.region}</span>
            <span className="gen-games">{gen.games.slice(0, 2).join(', ')}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default GenerationFilter;
