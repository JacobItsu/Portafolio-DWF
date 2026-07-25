import { Gauge, Cog, Zap, Wrench, Settings, Disc, Wind, Battery } from 'lucide-react';

export const categories = [
  { id: 1, name: 'Frenos', icon: Disc, count: 5, description: 'Pastillas, discos, calipers y más' },
  { id: 2, name: 'Motor', icon: Cog, count: 5, description: 'Repuestos internos y externos' },
  { id: 3, name: 'Suspensión', icon: Settings, count: 5, description: 'Amortiguadores, resortes, brazos' },
  { id: 4, name: 'Eléctrico', icon: Zap, count: 5, description: 'Alternadores, marchas, sensores' },
  { id: 5, name: 'Transmisión', icon: Gauge, count: 5, description: 'Cajas de cambios, embragues' },
  { id: 6, name: 'Filtros', icon: Wind, count: 5, description: 'Aire, aceite, gasolina, cabina' },
  { id: 7, name: 'Embrague', icon: Wrench, count: 5, description: 'Discos, rodamientos, cilindros' },
  { id: 8, name: 'Escape', icon: Battery, count: 5, description: 'Mofles, catalíticos, tuberías' },
];
