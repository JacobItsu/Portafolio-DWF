import { useExport } from '../../hooks/useExport';
import './ExportButton.css';

function ExportButton({ pokemon1, pokemon2, disabled = false }) {
  const { exportAsPNG, exporting, setRef } = useExport();

  if (!pokemon1 || !pokemon2) {
    return null;
  }

  const handleExport = async () => {
    const filename = `${pokemon1.name}_vs_${pokemon2.name}`;
    await exportAsPNG(filename);
  };

  return (
    <button
      className={`export-button ${exporting ? 'exporting' : ''}`}
      onClick={handleExport}
      disabled={exporting || disabled}
    >
      {exporting ? (
        <>
          <span className="export-spinner"></span>
          <span>Exportando...</span>
        </>
      ) : (
        <>
          <span className="export-icon">📷</span>
          <span>Exportar como imagen</span>
        </>
      )}
    </button>
  );
}

export default ExportButton;
