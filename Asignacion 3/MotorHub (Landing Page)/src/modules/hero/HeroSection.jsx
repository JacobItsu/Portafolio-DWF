import { ChevronDown, Star, Truck, Shield } from 'lucide-react';
import VehicleSelector from './VehicleSelector';
import Button from '../../components/common/Button';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero__background" />
      
      <div className="hero__particles">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="hero__particle" />
        ))}
      </div>

      <div className="hero__content">
        <div className="hero__badge">
          <Star size={16} />
          <span>Repuestos de Calidad Premium</span>
        </div>

        <h1 className="hero__title">
          Potencia Tu Auto con{' '}
          <span className="hero__title-highlight">Repuestos de Alto Rendimiento</span>
        </h1>

        <p className="hero__subtitle">
          Encuentra los mejores repuestos automotrices con garantía y envío rápido. 
          Más de 50,000 repuestos compatibles con todas las marcas.
        </p>

        <div className="hero__stats">
          <div className="hero__stat">
            <div className="hero__stat-value">50K+</div>
            <div className="hero__stat-label">Repuestos Disponibles</div>
          </div>
          <div className="hero__stat">
            <div className="hero__stat-value">100+</div>
            <div className="hero__stat-label">Marcas</div>
          </div>
          <div className="hero__stat">
            <div className="hero__stat-value">24h</div>
            <div className="hero__stat-label">Envío Express</div>
          </div>
          <div className="hero__stat">
            <div className="hero__stat-value">99%</div>
            <div className="hero__stat-label">Satisfacción</div>
          </div>
        </div>

        <div className="hero__actions">
          <Button variant="primary" size="lg" icon={Truck}>
            Ver Catálogo
          </Button>
          <Button variant="secondary" size="lg" icon={Shield}>
            Garantía Total
          </Button>
        </div>

        <VehicleSelector />
      </div>

      <div className="hero__scroll-indicator">
        <ChevronDown size={32} className="hero__scroll-icon" />
      </div>
    </section>
  );
};

export default HeroSection;
