import { useState } from 'react';
import { Search, Info, CheckCircle, Truck, Shield } from 'lucide-react';
import Button from '../../components/common/Button';
import './VinSearchBlock.css';

const VinSearchBlock = () => {
  const [vin, setVin] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async () => {
    if (!vin.trim()) return;
    
    setIsSearching(true);
    // Simular búsqueda
    setTimeout(() => {
      setIsSearching(false);
      console.log('Buscando VIN:', vin);
    }, 2000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <section id="compatibility" className="vin-search">
      <div className="vin-search__container">
        <div className="vin-search__header">
          <h2 className="vin-search__title">Verifica la Compatibilidad</h2>
          <p className="vin-search__subtitle">
            Ingresa el número VIN de tu vehículo para encontrar repuestos 100% compatibles
          </p>
          <div className="vin-search__info">
            <Info size={16} />
            <span>El VIN se encuentra en tu placa de matrícula o en el parabrisas</span>
          </div>
        </div>

        <div className="vin-search__form">
          <div className="vin-search__input-group">
            <input
              type="text"
              className="vin-search__input"
              placeholder="Ingresa tu número VIN (17 caracteres)"
              value={vin}
              onChange={(e) => setVin(e.target.value.toUpperCase())}
              onKeyPress={handleKeyPress}
              maxLength={17}
            />
            <Button 
              variant="primary" 
              size="lg" 
              icon={Search}
              onClick={handleSearch}
              disabled={isSearching}
            >
              {isSearching ? 'Buscando...' : 'Verificar'}
            </Button>
          </div>

          <p className="vin-search__help">
            <Info size={14} />
            ¿No sabes qué es un VIN?{' '}
            <span className="vin-search__help-link">Haz clic aquí para saber más</span>
          </p>

          <div className="vin-search__features">
            <div className="vin-search__feature">
              <div className="vin-search__feature-icon">
                <CheckCircle size={20} />
              </div>
              <span className="vin-search__feature-text">
                100% Compatible garantizado
              </span>
            </div>
            <div className="vin-search__feature">
              <div className="vin-search__feature-icon">
                <Truck size={20} />
              </div>
              <span className="vin-search__feature-text">
                Envío rápido en 24-48h
              </span>
            </div>
            <div className="vin-search__feature">
              <div className="vin-search__feature-icon">
                <Shield size={20} />
              </div>
              <span className="vin-search__feature-text">
                Garantía de 12 meses
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VinSearchBlock;
