const brakePadImages = [
  'https://images.unsplash.com/photo-1729522795290-fba8f0784534?w=600&q=80',
  'https://images.unsplash.com/photo-1703953180232-d797ba79021e?w=600&q=80',
  'https://images.unsplash.com/photo-1677265853290-dc649e32a910?w=600&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80',
  'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80'
];

const engineImages = [
  'https://images.unsplash.com/photo-1739488754789-5a2e85ee6a79?w=600&q=80',
  'https://images.unsplash.com/photo-1652048184069-dae95c75b73f?w=600&q=80',
  'https://images.unsplash.com/photo-1640556795357-71d4078d6228?w=600&q=80',
  'https://images.unsplash.com/photo-1731942556761-d42b622986b8?w=600&q=80',
  'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80'
];

const suspensionImages = [
  'https://images.unsplash.com/photo-1772308005714-976160554238?w=600&q=80',
  'https://images.unsplash.com/photo-1672626923049-340a0cc19cb1?w=600&q=80',
  'https://images.unsplash.com/photo-1760317890353-5b156b3f9769?w=600&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80',
  'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80'
];

const electricImages = [
  'https://images.unsplash.com/photo-1760713174351-4e7350ff797e?w=600&q=80',
  'https://images.unsplash.com/photo-1652048184069-dae95c75b73f?w=600&q=80',
  'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80',
  'https://images.unsplash.com/photo-1739488754789-5a2e85ee6a79?w=600&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80'
];

const transmissionImages = [
  'https://images.unsplash.com/photo-1725916631373-23184b9b9170?w=600&q=80',
  'https://images.unsplash.com/photo-1652048184069-dae95c75b73f?w=600&q=80',
  'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80',
  'https://images.unsplash.com/photo-1739488754789-5a2e85ee6a79?w=600&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80'
];

const filterImages = [
  'https://images.unsplash.com/photo-1777118947168-b6e806cb80cf?w=600&q=80',
  'https://images.unsplash.com/photo-1635437536607-b8572f443763?w=600&q=80',
  'https://images.unsplash.com/photo-1642075223291-f9ec545889fa?w=600&q=80',
  'https://images.unsplash.com/photo-1583606558039-7ffb2dae52cd?w=600&q=80',
  'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80'
];

const clutchImages = [
  'https://images.unsplash.com/photo-1725916631373-23184b9b9170?w=600&q=80',
  'https://images.unsplash.com/photo-1652048184069-dae95c75b73f?w=600&q=80',
  'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80',
  'https://images.unsplash.com/photo-1739488754789-5a2e85ee6a79?w=600&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80'
];

const exhaustImages = [
  'https://images.unsplash.com/photo-1721355623664-a2b6ee2b06c1?w=600&q=80',
  'https://images.unsplash.com/photo-1703778785063-1fb14ac295c2?w=600&q=80',
  'https://images.unsplash.com/photo-1760466871161-87951cabc241?w=600&q=80',
  'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80'
];

export const products = [
  // ══════════════════════════════════════════
  // CATEGORÍA 1: FRENOS (5 productos)
  // ══════════════════════════════════════════
  {
    id: 1,
    name: 'Pastillas de Freno Brembo',
    category: 1,
    price: 89.99,
    originalPrice: 119.99,
    brand: 'Brembo',
    compatibility: ['Toyota Corolla', 'Honda Civic', 'Ford Focus'],
    rating: 4.8,
    reviews: 342,
    image: brakePadImages[0],
    images: brakePadImages,
    badge: 'Más Vendido',
    description: 'Pastillas de freno cerámicas de alto rendimiento. Garantía de 24 meses.',
    specs: ['Material: Cerámica', 'Posición: Delantera', 'Garantía: 24 meses']
  },
  {
    id: 2,
    name: 'Disco de Freno Brembo',
    category: 1,
    price: 149.99,
    originalPrice: 189.99,
    brand: 'Brembo',
    compatibility: ['Toyota Camry', 'Honda Accord', 'BMW Serie 3'],
    rating: 4.7,
    reviews: 218,
    image: brakePadImages[1],
    images: brakePadImages,
    badge: 'Nuevo',
    description: 'Disco de freno ventilado con tratamiento térmico para mayor disipación de calor.',
    specs: ['Diámetro: 280mm', 'Tipo: Ventilado', 'Garantía: 18 meses']
  },
  {
    id: 27,
    name: 'Caliper de Freno Brembo',
    category: 1,
    price: 219.99,
    originalPrice: 279.99,
    brand: 'Brembo',
    compatibility: ['BMW Serie 3', 'Mercedes Clase C', 'Audi A4'],
    rating: 4.9,
    reviews: 156,
    image: brakePadImages[2],
    images: brakePadImages,
    badge: 'Premium',
    description: 'Caliper de freno monobloque de aluminio con acabado rojo deportivo.',
    specs: ['Material: Aluminio', 'Pistones: 4', 'Garantía: 24 meses']
  },
  {
    id: 28,
    name: 'Línea de Freno Goodridge',
    category: 1,
    price: 67.99,
    originalPrice: 89.99,
    brand: 'Goodridge',
    compatibility: ['Ford Mustang', 'Chevrolet Camaro', 'Dodge Challenger'],
    rating: 4.6,
    reviews: 89,
    image: brakePadImages[3],
    images: brakePadImages,
    description: 'Línea de freno de acero inoxidable con funda de kevlar.',
    specs: ['Material: Acero Inoxidable', 'Presión: 3000 PSI', 'Garantía: 12 meses']
  },
  {
    id: 29,
    name: 'Líquido de Freno Motul DOT 5.1',
    category: 1,
    price: 18.99,
    originalPrice: 24.99,
    brand: 'Motul',
    compatibility: ['Universal'],
    rating: 4.7,
    reviews: 423,
    image: brakePadImages[4],
    images: brakePadImages,
    badge: 'Popular',
    description: 'Líquido de frenos sintético de alto punto de ebullición.',
    specs: ['Tipo: DOT 5.1', 'Volumen: 500ml', 'Punto de ebullición: 270°C']
  },

  // ══════════════════════════════════════════
  // CATEGORÍA 2: MOTOR (5 productos)
  // ══════════════════════════════════════════
  {
    id: 9,
    name: 'Bomba de Agua Dayco',
    category: 2,
    price: 89.99,
    originalPrice: 119.99,
    brand: 'Dayco',
    compatibility: ['Ford Explorer', 'Chevrolet Equinox', 'Honda Pilot'],
    rating: 4.6,
    reviews: 178,
    image: engineImages[0],
    images: engineImages,
    description: 'Bomba de agua con impulsores de alta resistencia.',
    specs: ['Material: Aluminio', 'Flujo: 120 L/h', 'Garantía: 18 meses']
  },
  {
    id: 11,
    name: 'Cadena de Distribución INA',
    category: 2,
    price: 199.99,
    originalPrice: 249.99,
    brand: 'INA',
    compatibility: ['BMW Serie 3', 'Mercedes Clase C', 'Audi A4'],
    rating: 4.7,
    reviews: 89,
    image: engineImages[1],
    images: engineImages,
    description: 'Kit completo de distribución con tensor guía.',
    specs: ['Incluye: Cadena + Tensor + Guías', 'Garantía: 24 meses']
  },
  {
    id: 12,
    name: 'Radiador Denso',
    category: 2,
    price: 234.99,
    originalPrice: 289.99,
    brand: 'Denso',
    compatibility: ['Toyota RAV4', 'Honda CR-V', 'Nissan X-Trail'],
    rating: 4.8,
    reviews: 267,
    image: engineImages[2],
    images: engineImages,
    badge: 'Original',
    description: 'Radiador de aluminio de alto rendimiento con garantía de fábrica.',
    specs: ['Material: Aluminio', 'Filas: 42', 'Garantía: 24 meses']
  },
  {
    id: 30,
    name: 'Kit de Juntas Victor Reinz',
    category: 2,
    price: 145.99,
    originalPrice: 189.99,
    brand: 'Victor Reinz',
    compatibility: ['Toyota Camry', 'Honda Accord', 'Hyundai Sonata'],
    rating: 4.8,
    reviews: 134,
    image: engineImages[3],
    images: engineImages,
    badge: 'Garantía Extendida',
    description: 'Kit completo de juntas de culata con treatment de superficie.',
    specs: ['Incluye: Junta Culata + Juntas Tapa', 'Material: MLS', 'Garantía: 24 meses']
  },
  {
    id: 31,
    name: 'Bomba de Aceite Aisin',
    category: 2,
    price: 78.99,
    originalPrice: 99.99,
    brand: 'Aisin',
    compatibility: ['Toyota Corolla', 'Honda Civic', 'Mazda 3'],
    rating: 4.6,
    reviews: 112,
    image: engineImages[4],
    images: engineImages,
    description: 'Bomba de aceite de engranajes de alta eficiencia.',
    specs: ['Flujo: 60 L/min', 'Presión: 60 PSI', 'Garantía: 18 meses']
  },

  // ══════════════════════════════════════════
  // CATEGORÍA 3: SUSPENSIÓN (5 productos)
  // ══════════════════════════════════════════
  {
    id: 3,
    name: 'Amortiguador Monroe',
    category: 3,
    price: 129.99,
    originalPrice: 159.99,
    brand: 'Monroe',
    compatibility: ['Ford Escape', 'Chevrolet Tracker', 'Nissan Qashqai'],
    rating: 4.6,
    reviews: 189,
    image: suspensionImages[0],
    images: suspensionImages,
    badge: 'Oferta',
    description: 'Amortiguador de gas presurizado para mayor estabilidad.',
    specs: ['Tipo: Gas', 'Posición: Delantero', 'Garantía: 12 meses']
  },
  {
    id: 32,
    name: 'Muelle Helicoidal Eibach',
    category: 3,
    price: 189.99,
    originalPrice: 239.99,
    brand: 'Eibach',
    compatibility: ['Volkswagen Golf', 'Ford Focus', 'Seat León'],
    rating: 4.8,
    reviews: 145,
    image: suspensionImages[1],
    images: suspensionImages,
    badge: 'Alto Rendimiento',
    description: 'Muelle helicoidal deportivo para reducción de 30mm.',
    specs: ['Reducción: 30mm', 'Material: Acero Aleado', 'Garantía: 24 meses']
  },
  {
    id: 33,
    name: 'Brazo de Control Delphi',
    category: 3,
    price: 67.99,
    originalPrice: 89.99,
    brand: 'Delphi',
    compatibility: ['Toyota Corolla', 'Honda Civic', 'Hyundai Elantra'],
    rating: 4.5,
    reviews: 98,
    image: suspensionImages[2],
    images: suspensionImages,
    description: 'Brazo de control delantero con buje de goma vulcanizada.',
    specs: ['Posición: Delantero Inferior', 'Material: Acero Forjado', 'Garantía: 12 meses']
  },
  {
    id: 34,
    name: 'Barra Estabilizadora Meyle',
    category: 3,
    price: 54.99,
    originalPrice: 74.99,
    brand: 'Meyle',
    compatibility: ['BMW Serie 3', 'Mercedes Clase C', 'Audi A4'],
    rating: 4.6,
    reviews: 76,
    image: suspensionImages[3],
    images: suspensionImages,
    description: 'Barra estabilizadora delantera con terminales ajustables.',
    specs: ['Diámetro: 25mm', 'Material: Acero', 'Garantía: 12 meses']
  },
  {
    id: 35,
    name: 'Kit de Bujes Lemförder',
    category: 3,
    price: 42.99,
    originalPrice: 59.99,
    brand: 'Lemförder',
    compatibility: ['Toyota Camry', 'Honda Accord', 'Nissan Altima'],
    rating: 4.7,
    reviews: 167,
    image: suspensionImages[4],
    images: suspensionImages,
    badge: 'Popular',
    description: 'Kit de bujes de suspensión delantera de alta durabilidad.',
    specs: ['Piezas: 8', 'Material: Poliuretano', 'Garantía: 18 meses']
  },

  // ══════════════════════════════════════════
  // CATEGORÍA 4: ELÉCTRICO (5 productos)
  // ══════════════════════════════════════════
  {
    id: 5,
    name: 'Bobina de Encendido Delphi',
    category: 4,
    price: 45.99,
    originalPrice: 65.99,
    brand: 'Delphi',
    compatibility: ['Honda Civic', 'Toyota Yaris', 'Ford Focus'],
    rating: 4.5,
    reviews: 234,
    image: electricImages[0],
    images: electricImages,
    description: 'Bobina de encendido de alto voltaje para mejor rendimiento.',
    specs: ['Voltaje: 40KV', 'Tipo: Pencil', 'Garantía: 12 meses']
  },
  {
    id: 8,
    name: 'Sensor O2 Bosch',
    category: 4,
    price: 67.99,
    originalPrice: 89.99,
    brand: 'Bosch',
    compatibility: ['Toyota Camry', 'Honda Accord', 'BMW Serie 3'],
    rating: 4.8,
    reviews: 312,
    image: electricImages[1],
    images: electricImages,
    badge: 'Garantía Extendida',
    description: 'Sensor de oxígeno de amplio banda para diagnóstico preciso.',
    specs: ['Tipo: Amplio Banda', 'Cable: 4 cables', 'Garantía: 24 meses']
  },
  {
    id: 36,
    name: 'Sensor MAP Bosch',
    category: 4,
    price: 52.99,
    originalPrice: 72.99,
    brand: 'Bosch',
    compatibility: ['Toyota Corolla', 'Honda Civic', 'Ford Focus'],
    rating: 4.7,
    reviews: 198,
    image: electricImages[2],
    images: electricImages,
    description: 'Sensor de presión absoluta del múltiple de admisión.',
    specs: ['Rango: 0-250 kPa', 'Tipo: Piezoresistivo', 'Garantía: 18 meses']
  },
  {
    id: 37,
    name: 'Sensor CKP Delphi',
    category: 4,
    price: 38.99,
    originalPrice: 54.99,
    brand: 'Delphi',
    compatibility: ['Honda Civic', 'Toyota Yaris', 'Mazda 3'],
    rating: 4.6,
    reviews: 145,
    image: electricImages[3],
    images: electricImages,
    description: 'Sensor de posición del cigüeñal de efecto Hall.',
    specs: ['Tipo: Efecto Hall', 'Cable: 3 cables', 'Garantía: 12 meses']
  },
  {
    id: 38,
    name: 'Juego de Relés Bosch',
    category: 4,
    price: 24.99,
    originalPrice: 34.99,
    brand: 'Bosch',
    compatibility: ['Universal'],
    rating: 4.8,
    reviews: 567,
    image: electricImages[4],
    images: electricImages,
    badge: 'Más Vendido',
    description: 'Set de 5 relés de calidad OEM para sistema eléctrico.',
    specs: ['Piezas: 5', 'Voltaje: 12V', 'Corriente: 30A']
  },

  // ══════════════════════════════════════════
  // CATEGORÍA 5: TRANSMISIÓN (5 productos)
  // ══════════════════════════════════════════
  {
    id: 39,
    name: 'Kit de Transferencia NP271',
    category: 5,
    price: 349.99,
    originalPrice: 429.99,
    brand: 'Spicer',
    compatibility: ['Ford F-150', 'Chevrolet Silverado', 'Ram 1500'],
    rating: 4.8,
    reviews: 89,
    image: transmissionImages[0],
    images: transmissionImages,
    badge: 'Premium',
    description: 'Kit de transferencia para vehículos 4x4 con reductora.',
    specs: ['Tipo: 2Velocidades', 'Tracción: 4x4', 'Garantía: 24 meses']
  },
  {
    id: 40,
    name: 'Junta Homocinética GKN',
    category: 5,
    price: 89.99,
    originalPrice: 119.99,
    brand: 'GKN',
    compatibility: ['Toyota Corolla', 'Honda Civic', 'Ford Focus'],
    rating: 4.6,
    reviews: 134,
    image: transmissionImages[1],
    images: transmissionImages,
    description: 'Junta homocinética exterior de acero templado.',
    specs: ['Tipo: Exterior', 'Material: Acero Templado', 'Garantía: 12 meses']
  },
  {
    id: 41,
    name: 'Aceite de Transmisión Valvoline',
    category: 5,
    price: 32.99,
    originalPrice: 44.99,
    brand: 'Valvoline',
    compatibility: ['Universal'],
    rating: 4.7,
    reviews: 389,
    image: transmissionImages[2],
    images: transmissionImages,
    badge: 'Popular',
    description: 'Aceite sintético para transmisión manual de alto rendimiento.',
    specs: ['Tipo: Sintético', 'Viscosidad: 75W-90', 'Volumen: 1L']
  },
  {
    id: 42,
    name: 'Cable de Transmisión Dorman',
    category: 5,
    price: 34.99,
    originalPrice: 49.99,
    brand: 'Dorman',
    compatibility: ['Honda Civic', 'Toyota Corolla', 'Hyundai Accent'],
    rating: 4.5,
    reviews: 87,
    image: transmissionImages[3],
    images: transmissionImages,
    description: 'Cable de cambio de transmisión con funda protectora.',
    specs: ['Longitud: 1.2m', 'Material: Acero + Nylon', 'Garantía: 12 meses']
  },
  {
    id: 43,
    name: 'Aceite Automático Dexron VI',
    category: 5,
    price: 38.99,
    originalPrice: 52.99,
    brand: 'ACDelco',
    compatibility: ['Chevrolet Malibu', 'GMC Terrain', 'Buick Encore'],
    rating: 4.8,
    reviews: 256,
    image: transmissionImages[4],
    images: transmissionImages,
    description: 'Fluido de transmisión automática completo sintético.',
    specs: ['Tipo: Dexron VI', 'Volumen: 1L', 'Compatibilidad: GM']
  },

  // ══════════════════════════════════════════
  // CATEGORÍA 6: FILTROS (5 productos)
  // ══════════════════════════════════════════
  {
    id: 4,
    name: 'Filtro de Aceite Mann',
    category: 6,
    price: 12.99,
    originalPrice: 18.99,
    brand: 'Mann',
    compatibility: ['Toyota Corolla', 'Honda Civic', 'Hyundai Accent'],
    rating: 4.9,
    reviews: 567,
    image: filterImages[0],
    images: filterImages,
    badge: 'Popular',
    description: 'Filtro de aceite de alta eficiencia con válvula antirretroceso.',
    specs: ['Tipo: Cartucho', 'Eficiencia: 99%', 'Garantía: 6 meses']
  },
  {
    id: 10,
    name: 'Filtro de Aire K&N',
    category: 6,
    price: 54.99,
    originalPrice: 69.99,
    brand: 'K&N',
    compatibility: ['Ford Mustang', 'Chevrolet Camaro', 'Dodge Challenger'],
    rating: 4.9,
    reviews: 456,
    image: filterImages[1],
    images: filterImages,
    badge: 'Alto Rendimiento',
    description: 'Filtro de aire lavable y reutilizable de alto flujo.',
    specs: ['Tipo: Cotton Gauze', 'Flujo: +50%', 'Garantía: Millón de km']
  },
  {
    id: 44,
    name: 'Filtro de Combustable Bosch',
    category: 6,
    price: 16.99,
    originalPrice: 22.99,
    brand: 'Bosch',
    compatibility: ['Toyota Camry', 'Honda Accord', 'Nissan Altima'],
    rating: 4.7,
    reviews: 312,
    image: filterImages[2],
    images: filterImages,
    description: 'Filtro de combustable de alta eficiencia con válvula anti-drenaje.',
    specs: ['Tipo: En línea', 'Eficiencia: 98%', 'Garantía: 12 meses']
  },
  {
    id: 45,
    name: 'Filtro de Cabina Mann',
    category: 6,
    price: 19.99,
    originalPrice: 27.99,
    brand: 'Mann',
    compatibility: ['Universal'],
    rating: 4.8,
    reviews: 423,
    image: filterImages[3],
    images: filterImages,
    badge: 'Más Vendido',
    description: 'Filtro de cabina con carbón activado contra olores.',
    specs: ['Tipo: Carbón Activado', 'Eficiencia: 99%', 'Garantía: 6 meses']
  },
  {
    id: 46,
    name: 'Filtro Hidráulico Wix',
    category: 6,
    price: 28.99,
    originalPrice: 38.99,
    brand: 'Wix',
    compatibility: ['Ford F-150', 'Chevrolet Silverado', 'Ram 1500'],
    rating: 4.6,
    reviews: 178,
    image: filterImages[4],
    images: filterImages,
    description: 'Filtro hidráulico para sistema de dirección asistida.',
    specs: ['Tipo: Cartucho', 'Presión: 1500 PSI', 'Garantía: 12 meses']
  },

  // ══════════════════════════════════════════
  // CATEGORÍA 7: EMBRAGUE (5 productos)
  // ══════════════════════════════════════════
  {
    id: 47,
    name: 'Cilindro Maestro LuK',
    category: 7,
    price: 56.99,
    originalPrice: 74.99,
    brand: 'LuK',
    compatibility: ['Ford Focus', 'Honda Civic', 'Volkswagen Golf'],
    rating: 4.6,
    reviews: 123,
    image: clutchImages[0],
    images: clutchImages,
    description: 'Cilindro maestro de embrague de alta calidad OEM.',
    specs: ['Diámetro: 3/4"', 'Material: Acero', 'Garantía: 12 meses']
  },
  {
    id: 48,
    name: 'Volante Bimasa LuK',
    category: 7,
    price: 349.99,
    originalPrice: 429.99,
    brand: 'LuK',
    compatibility: ['BMW Serie 3', 'Mercedes Clase C', 'Audi A4'],
    rating: 4.8,
    reviews: 89,
    image: clutchImages[1],
    images: clutchImages,
    badge: 'Premium',
    description: 'Volante bimasa de doble masa para mayor suavidad.',
    specs: ['Tipo: Doble Masa', 'Material: Acero', 'Garantía: 24 meses']
  },
  {
    id: 49,
    name: 'Rodamiento de Desembrague Sachs',
    category: 7,
    price: 29.99,
    originalPrice: 42.99,
    brand: 'Sachs',
    compatibility: ['Toyota Corolla', 'Honda Civic', 'Hyundai Accent'],
    rating: 4.5,
    reviews: 234,
    image: clutchImages[2],
    images: clutchImages,
    description: 'Rodamiento de desembrague hidráulico silencioso.',
    specs: ['Tipo: Hidráulico', 'Ruido: -40%', 'Garantía: 12 meses']
  },
  {
    id: 50,
    name: 'Disco de Embragine Exedy',
    category: 7,
    price: 78.99,
    originalPrice: 99.99,
    brand: 'Exedy',
    compatibility: ['Honda Civic', 'Toyota Yaris', 'Mazda 3'],
    rating: 4.7,
    reviews: 167,
    image: clutchImages[3],
    images: clutchImages,
    badge: 'Nuevo',
    description: 'Disco de embrague orgánico de alto torque.',
    specs: ['Diámetro: 215mm', 'Material: Orgánico', 'Garantía: 18 meses']
  },
  {
    id: 51,
    name: 'Cilindro Esclavo LuK',
    category: 7,
    price: 44.99,
    originalPrice: 59.99,
    brand: 'LuK',
    compatibility: ['Ford Focus', 'Volkswagen Golf', 'Seat León'],
    rating: 4.6,
    reviews: 98,
    image: clutchImages[4],
    images: clutchImages,
    description: 'Cilindro esclavo de embrague con sensor integrado.',
    specs: ['Tipo: Integrado con sensor', 'Material: Acero', 'Garantía: 12 meses']
  },

  // ══════════════════════════════════════════
  // CATEGORÍA 8: ESCAPE (5 productos)
  // ══════════════════════════════════════════
  {
    id: 7,
    name: 'Mofle de Escape Bosal',
    category: 8,
    price: 179.99,
    originalPrice: 219.99,
    brand: 'Bosal',
    compatibility: ['Toyota Corolla', 'Honda Civic', 'Ford Focus'],
    rating: 4.4,
    reviews: 98,
    image: exhaustImages[0],
    images: exhaustImages,
    description: 'Mofle de acero inoxidable con sonido deportivo.',
    specs: ['Material: Acero Inoxidable', 'Diámetro: 76mm', 'Garantía: 18 meses']
  },
  {
    id: 52,
    name: 'Sistema Cat-Back Magnaflow',
    category: 8,
    price: 549.99,
    originalPrice: 699.99,
    brand: 'Magnaflow',
    compatibility: ['Ford Mustang', 'Chevrolet Camaro', 'Dodge Challenger'],
    rating: 4.9,
    reviews: 234,
    image: exhaustImages[1],
    images: exhaustImages,
    badge: 'Premium',
    description: 'Sistema completo cat-back de acero inoxidable 304.',
    specs: ['Material: Acero Inoxidable 304', 'Diámetro: 76mm', 'Garantía: Crankcase de por vida']
  },
  {
    id: 53,
    name: 'Silenciador Truper',
    category: 8,
    price: 89.99,
    originalPrice: 119.99,
    brand: 'Truper',
    compatibility: ['Toyota Camry', 'Honda Accord', 'Hyundai Sonata'],
    rating: 4.5,
    reviews: 145,
    image: exhaustImages[2],
    images: exhaustImages,
    description: 'Silenciador universal de acero galvanizado.',
    specs: ['Material: Acero Galvanizado', 'Entrada: 51mm', 'Garantía: 12 meses']
  },
  {
    id: 54,
    name: 'Resonador Walker',
    category: 8,
    price: 64.99,
    originalPrice: 84.99,
    brand: 'Walker',
    compatibility: ['Ford Focus', 'Chevrolet Cruze', 'Nissan Sentra'],
    rating: 4.6,
    reviews: 112,
    image: exhaustImages[3],
    images: exhaustImages,
    description: 'Resonador de escape para reducción de ruido.',
    specs: ['Material: Acero', 'Diámetro: 63mm', 'Garantía: 12 meses']
  },
  {
    id: 55,
    name: 'Tubo de Escape Bosal',
    category: 8,
    price: 112.99,
    originalPrice: 145.99,
    brand: 'Bosal',
    compatibility: ['Toyota RAV4', 'Honda CR-V', 'Nissan X-Trail'],
    rating: 4.5,
    reviews: 87,
    image: exhaustImages[4],
    images: exhaustImages,
    badge: 'Oferta',
    description: 'Tubo de escape de acero inoxidable con doblez preciso.',
    specs: ['Material: Acero Inoxidable', 'Diámetro: 60mm', 'Garantía: 18 meses']
  }
];

export const getProductsByCategory = (categoryId) => {
  return products.filter(p => p.category === categoryId);
};

export const getProductById = (id) => {
  return products.find(p => p.id === id);
};
