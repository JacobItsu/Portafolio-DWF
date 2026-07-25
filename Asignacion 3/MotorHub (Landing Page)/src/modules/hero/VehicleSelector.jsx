import { useState } from 'react';
import { Search } from 'lucide-react';
import { brands, years } from '../../config/brands';
import Button from '../../components/common/Button';
import './VehicleSelector.css';

const VehicleSelector = () => {
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedModel, setSelectedModel] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const selectedBrandData = brands.find(b => b.id === parseInt(selectedBrand));
  const models = selectedBrandData ? selectedBrandData.models : [];

  const handleSearch = () => {
    console.log({ selectedBrand, selectedModel, selectedYear, selectedCategory });
  };

  return (
    <div className="vehicle-selector">
      <h3 className="vehicle-selector__title">Encuentra repuestos para tu vehículo</h3>
      <div className="vehicle-selector__form">
        <div className="vehicle-selector__field">
          <label className="vehicle-selector__label">Marca</label>
          <select 
            className="vehicle-selector__select"
            value={selectedBrand}
            onChange={(e) => {
              setSelectedBrand(e.target.value);
              setSelectedModel('');
            }}
          >
            <option value="">Seleccionar marca</option>
            {brands.map((brand) => (
              <option key={brand.id} value={brand.id}>{brand.name}</option>
            ))}
          </select>
        </div>

        <div className="vehicle-selector__field">
          <label className="vehicle-selector__label">Modelo</label>
          <select 
            className="vehicle-selector__select"
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            disabled={!selectedBrand}
          >
            <option value="">Seleccionar modelo</option>
            {models.map((model) => (
              <option key={model} value={model}>{model}</option>
            ))}
          </select>
        </div>

        <div className="vehicle-selector__field">
          <label className="vehicle-selector__label">Año</label>
          <select 
            className="vehicle-selector__select"
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
          >
            <option value="">Seleccionar año</option>
            {years.map((year) => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>

        <div className="vehicle-selector__field">
          <label className="vehicle-selector__label">Categoría</label>
          <select 
            className="vehicle-selector__select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">Todas</option>
            <option value="frenos">Frenos</option>
            <option value="motor">Motor</option>
            <option value="suspension">Suspensión</option>
            <option value="electrico">Eléctrico</option>
          </select>
        </div>

        <Button variant="primary" size="lg" icon={Search} onClick={handleSearch}>
          Buscar
        </Button>
      </div>
    </div>
  );
};

export default VehicleSelector;
