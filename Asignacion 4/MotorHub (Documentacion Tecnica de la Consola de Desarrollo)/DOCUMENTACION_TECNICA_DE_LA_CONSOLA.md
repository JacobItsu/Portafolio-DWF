# MotorHub - Documentacion Tecnica de la Consola de Desarrollo

## 1. Informacion General del Proyecto

| Campo | Valor |
|-------|-------|
| **Nombre** | MotorHub |
| **Version** | 1.0.0 |
| **Descripcion** | Landing page de repuestos automotrices de alto rendimiento |
| **Framework** | React 19.2.8 |
| **Bundler** | Vite 8.1.5 |
| **Estilos** | Tailwind CSS 4.3.3 + CSS personalizado |
| **Iconografia** | Lucide React 1.26.0 |
| **Tipo de modulo** | ES Modules (`"type": "module"`) |

---

## 2. Comandos de la Consola de Desarrollo

### 2.1 Comandos Principales

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo (puerto 3000, abre navegador automaticamente)
npm run dev

# Generar build de produccion en /dist
npm run build

# Previsualizar build de produccion
npm run preview
```

### 2.2 Configuracion del Servidor de Desarrollo

Definido en `vite.config.js`:

```js
server: {
  port: 3000,    // Puerto del servidor de desarrollo
  open: true     // Abre el navegador automaticamente al iniciar
}
```

**URL de desarrollo:** `http://localhost:3000`

---

## 3. Estructura del Proyecto

```
MotorHub/
├── index.html                    # Punto de entrada HTML
├── package.json                  # Configuracion de dependencias y scripts
├── vite.config.js                # Configuracion de Vite
├── public/
│   └── favicon.svg               # Icono del sitio
└── src/
    ├── main.jsx                  # Punto de entrada de React
    ├── App.jsx                   # Componente raiz (enrutamiento por estado)
    ├── App.css                   # Estilos del componente raiz
    ├── assets/
    │   └── logo.svg              # Logo de MotorHub
    ├── styles/
    │   └── theme.css             # Variables CSS, reset global, animaciones
    ├── config/                   # Datos estaticos de la aplicacion
    │   ├── brands.js             # Marcas vehiculares y modelos
    │   ├── categories.js         # Categorias de productos
    │   ├── faqData.js            # Preguntas frecuentes
    │   ├── navLinks.js           # Links de navegacion y footer
    │   └── products.js           # Catalogo de productos
    ├── context/
    │   └── CartContext.jsx       # Estado global del carrito de compras
    ├── components/               # Componentes reutilizables
    │   ├── common/
    │   │   ├── Button.jsx/.css   # Boton con variantes (primary/secondary/outline)
    │   │   ├── Badge.jsx/.css    # Etiqueta con variantes de color
    │   │   └── Modal.jsx/.css    # Modal generico con overlay
    │   └── layout/
    │       ├── Navbar.jsx/.css   # Barra de navegacion fija
    │       └── Footer.jsx/.css   # Pie de pagina
    └── modules/                  # Modulos funcionales
        ├── hero/
        │   ├── HeroSection.jsx/.css    # Seccion principal hero
        │   └── VehicleSelector.jsx/.css # Selector de vehiculo por marca/modelo
        ├── catalog/
        │   ├── CategoryGrid.jsx/.css   # Grid de categorias
        │   └── CategoryCard.jsx/.css   # Tarjeta de categoria
        ├── compatibility/
        │   └── VinSearchBlock.jsx/.css # Buscador por VIN
        ├── faq/
        │   └── FaqAccordion.jsx/.css   # Acordeon de preguntas frecuentes
        ├── products/
        │   ├── ProductList.jsx/.css     # Lista de productos por categoria
        │   ├── ProductCard.jsx/.css     # Tarjeta de producto
        │   └── ProductDetailsModal.jsx/.css # Modal de detalles del producto
        ├── cart/
        │   └── CartDrawer.jsx/.css      # Drawer lateral del carrito
        └── checkout/
            └── CheckoutPage.jsx/.css    # Pagina de checkout multi-paso
```

---

## 4. Dependencias

### 4.1 Dependencias de Produccion

| Paquete | Version | Uso |
|---------|---------|-----|
| `react` | ^19.2.8 | Libreria principal de UI |
| `react-dom` | ^19.2.8 | Renderizado en DOM |
| `lucide-react` | ^1.26.0 | Iconos SVG como componentes React |

### 4.2 Dependencias de Desarrollo

| Paquete | Version | Uso |
|---------|---------|-----|
| `vite` | ^8.1.5 | Bundler y servidor de desarrollo |
| `@vitejs/plugin-react` | ^6.0.4 | Plugin de React para Vite (Fast Refresh) |
| `tailwindcss` | ^4.3.3 | Framework de utilidades CSS |
| `@tailwindcss/vite` | ^4.3.3 | Plugin de Tailwind para Vite |
| `postcss` | ^8.5.23 | Procesador de CSS |
| `autoprefixer` | ^10.5.4 | Prefijos automaticos de CSS |

---

## 5. Sistema de Tema y Estilos

### 5.1 Variables CSS (Custom Properties)

Definidas en `src/styles/theme.css`:

```css
:root {
  /* Colores de fondo */
  --bg-primary: #0a0a0f;
  --bg-secondary: #12121a;
  --bg-card: #1a1a24;
  --bg-card-hover: #22222e;

  /* Acentos */
  --accent-red: #e63946;
  --accent-red-dark: #b82e38;
  --accent-orange: #ff6b35;

  /* Texto */
  --text-primary: #ffffff;
  --text-secondary: #9ca3af;
  --text-muted: #6b7280;

  /* Bordes */
  --border-color: #2a2a3a;
  --border-glow: rgba(230, 57, 70, 0.3);

  /* Gradientes */
  --gradient-dark: linear-gradient(135deg, #0a0a0f 0%, #1a1a24 100%);
  --gradient-accent: linear-gradient(135deg, #e63946 0%, #ff6b35 100%);
  --gradient-accent-hover: linear-gradient(135deg, #ff6b35 0%, #e63946 100%);

  /* Sombras */
  --shadow-glow: 0 0 20px rgba(230, 57, 70, 0.3);
  --shadow-card: 0 4px 20px rgba(0, 0, 0, 0.4);

  /* Transiciones */
  --transition-fast: 0.2s ease;
  --transition-normal: 0.3s ease;
  --transition-slow: 0.5s ease;
}
```

### 5.2 Paleta de Colores de Tailwind (Theme)

```css
@theme {
  --color-primary: #e63946;
  --color-primary-dark: #b82e38;
  --color-secondary: #ff6b35;
  --color-dark: #0a0a0f;
  --color-dark-secondary: #12121a;
  --color-dark-card: #1a1a24;
  --color-text-primary: #ffffff;
  --color-text-secondary: #9ca3af;
  --color-border: #2a2a3a;
}
```

### 5.3 Tipografia

| Elemento | Fuente | Peso |
|----------|--------|------|
| Cuerpo de texto | Inter | 300-700 |
| Titulos (h1-h6) | Orbitron | 700 |

### 5.4 Animaciones Globales

| Nombre | Descripcion | Duracion |
|--------|-------------|----------|
| `fadeInUp` | Elemento aparece deslizandose hacia arriba | 0.6s |
| `pulse` | Efecto de pulsacion (opacidad) | 2s infinito |
| `glow` | Efecto de brillo con sombra roja | 2s infinito |

### 5.5 Convencion de Nomenclatura CSS

Se utiliza **BEM (Block Element Modifier)** con prefijo de modulo:

```
.block__element--modifier
```

Ejemplo: `.product-card__price`, `.button--primary`, `.navbar--scrolled`

---

## 6. Arquitectura de Componentes

### 6.1 Componentes Reutilizables (`components/`)

#### Button (`components/common/Button.jsx`)

| Prop | Tipo | Default | Descripcion |
|------|------|---------|-------------|
| `children` | ReactNode | - | Contenido del boton |
| `variant` | string | `'primary'` | Variante: `primary`, `secondary`, `outline` |
| `size` | string | `'md'` | Tamano: `sm`, `md`, `lg` |
| `icon` | Component | - | Componente de icono de Lucide |
| `onClick` | function | - | Handler de clic |
| `disabled` | boolean | `false` | Estado deshabilitado |
| `className` | string | `''` | Clases adicionales |
| `type` | string | `'button'` | Tipo HTML del boton |

#### Badge (`components/common/Badge.jsx`)

| Prop | Tipo | Default | Descripcion |
|------|------|---------|-------------|
| `text` | string | - | Texto de la etiqueta |
| `variant` | string | `'info'` | Variante: `success`, `warning`, `info`, `danger` |
| `className` | string | `''` | Clases adicionales |

#### Modal (`components/common/Modal.jsx`)

| Prop | Tipo | Default | Descripcion |
|------|------|---------|-------------|
| `isOpen` | boolean | - | Controla visibilidad |
| `onClose` | function | - | Callback al cerrar |
| `title` | string | - | Titulo del modal |
| `children` | ReactNode | - | Contenido del modal |

Cierra al hacer clic en el overlay. Animacion de slideUp.

### 6.2 Componentes de Layout (`components/layout/`)

#### Navbar (`components/layout/Navbar.jsx`)

- Posicion fija (`position: fixed`) con `z-index: 100`
- Efecto de scroll: cambia opacidad y padding al scrollear > 50px
- Menu mobile responsive con hamburger toggle
- Badge de cantidad del carrito
- Boton "Cotizar Ahora"

#### Footer (`components/layout/Footer.jsx`)

- Grid de 4 columnas (brand + 3 columnas de links)
- Links sociales con iconos
- Seccion de copyright y metodos de pago

---

## 7. Modulos Funcionales (`modules/`)

### 7.1 Hero (`modules/hero/`)

**HeroSection** - Seccion principal full-screen:
- Badge de "Repuestos de Calidad Premium"
- Titulo con texto degradado
- Estadisticas: 50K+ repuestos, 100+ marcas, 24h envio, 99% satisfaccion
- Botones de accion
- Indicador de scroll animado
- Particulas flotantes animadas

**VehicleSelector** - Buscador de vehiculo:
- Selector de marca (dropdown dinamico)
- Selector de modelo (depende de la marca seleccionada)
- Selector de ano (2001-2026)
- Selector de categoria
- Estado manejado con `useState`

### 7.2 Catalogo (`modules/catalog/`)

**CategoryGrid** - Grid responsivo de 8 categorias:
- Frenos, Motor, Suspension, Electrico, Transmision, Filtros, Embrague, Escape
- Grid: 4 columnas (desktop) -> 3 (tablet) -> 2 (movil) -> 1 (small)

**CategoryCard** - Tarjeta interactiva:
- Icono de Lucide React
- Contador de productos
- Efecto hover: elevate + borde rojo + sombra

### 7.3 Compatibilidad (`modules/compatibility/`)

**VinSearchBlock** - Buscador por VIN:
- Input de 17 caracteres (formato VIN estandar)
- Conversion automatica a mayusculas
- Simulacion de busqueda con `setTimeout` (2s)
- Caracteristicas destacadas: compatibilidad, envio, garantia

### 7.4 FAQ (`modules/faq/`)

**FaqAccordion** - Acordeon de preguntas frecuentes:
- 10 preguntas predefinidas en `config/faqData.js`
- Solo un item abierto a la vez
- Animacion de expandir/colapsar con `maxHeight`
- Icono chevron rota 180 grados al abrir

### 7.5 Productos (`modules/products/`)

**ProductList** - Vista de productos por categoria:
- Filtro de ordenamiento: default, precio (menor/mayor), rating, resenas
- Grid responsivo con `auto-fill, minmax(300px, 1fr)`
- Estado de空 cuando no hay productos

**ProductCard** - Tarjeta de producto:
- Imagen con efecto zoom en hover
- Badge (Más Vendido, Nuevo, Oferta, etc.)
- Estrellas de calificacion
- Tags de compatibilidad (max 2 visibles + contador)
- Precio actual, precio original tachado, descuento calculado
- Botones: "Agregar" y "Ver detalles"

**ProductDetailsModal** - Modal de detalles:
- Layout de 2 columnas: imagen + info
- Lista de especificaciones con checkmarks
- Tags de compatibilidad completos
- Selector de cantidad (+/-)
- Boton "Agregar al Carrito"

### 7.6 Carrito (`modules/cart/`)

**CartDrawer** - Drawer lateral:
- Ancho fijo: 420px (100% en mobile)
- Overlay oscuro con cierre al clickear
- Items con imagen, nombre, marca, precio, controles de cantidad
- Resumen: subtotal, envio (gratis si > $150), IVA (16%), total
- Persistencia en `localStorage` (clave: `motorhub-cart`)

### 7.7 Checkout (`modules/checkout/`)

**CheckoutPage** - Proceso de pago multi-paso:

| Paso | Contenido | Campos |
|------|-----------|--------|
| 1 | Datos Personales | firstName, lastName, email, phone |
| 2 | Direccion de Envio | address, city, state, zipCode |
| 3 | Datos de Pago | cardNumber, cardName, expiry, cvv |

- Barra de progreso visual con 3 pasos
- Validacion por paso con mensajes de error
- Formateo automatico: tarjeta (espacios cada 4), fecha (MM/YY), CVV (solo digitos)
- Simulacion de procesamiento de pago (3 segundos)
- Resumen del pedido sticky en desktop

---

## 8. Estado Global - CartContext

### 8.1 Provider

Ubicacion: `src/context/CartContext.jsx`

### 8.2 State

| Campo | Tipo | Descripcion |
|-------|------|-------------|
| `items` | Array | Array de productos en el carrito |
| `isCartOpen` | boolean | Visibilidad del drawer del carrito |

### 8.3 Funciones Expuestas

| Funcion | Parametros | Descripcion |
|---------|------------|-------------|
| `addItem` | `(product, quantity=1)` | Agrega producto o incrementa cantidad si ya existe |
| `removeItem` | `(productId)` | Elimina producto del carrito |
| `updateQuantity` | `(productId, quantity)` | Actualiza cantidad (elimina si quantity <= 0) |
| `clearCart` | `()` | Vacia el carrito |
| `getCartTotal` | `()` | Retorna suma de (precio * cantidad) de todos los items |
| `getCartCount` | `()` | Retorna suma de cantidades de todos los items |
| `toggleCart` | `()` | Alterna visibilidad del drawer |
| `setIsCartOpen` | `(boolean)` | Establece visibilidad del drawer |

### 8.4 Persistencia

- **Clave de localStorage:** `motorhub-cart`
- **Serializacion:** `JSON.stringify/parse`
- Se sincroniza automaticamente via `useEffect`

---

## 9. Sistema de Enrutamiento (por Estado)

El proyecto NO usa un enrutador externo. La navegacion se maneja con estado en `App.jsx`:

```js
const [currentView, setCurrentView] = useState('home');
```

| Vista | Descripcion | Componentes Visibles |
|-------|-------------|---------------------|
| `home` | Pagina principal | HeroSection, CategoryGrid, VinSearchBlock, FaqAccordion |
| `products` | Lista de productos | ProductList (con ProductDetailsModal) |
| `checkout` | Proceso de pago | CheckoutPage (sin Navbar ni Footer) |

**Transiciones:**
- Home -> Products: `handleCategoryClick(categoryId)`
- Products -> Home: `handleBackToHome()`
- Home/Products -> Checkout: `handleCheckout()`
- Checkout -> Home: `handleCheckoutComplete()` (limpia carrito)

---

## 10. Datos Estaticos (`config/`)

### 10.1 Marcas (`brands.js`)

10 marcas: Toyota, Honda, BMW, Mercedes-Benz, Ford, Chevrolet, Nissan, Audi, Hyundai, Kia.
Cada marca incluye 6 modelos. Array de anos: 2001-2026.

### 10.2 Categorias (`categories.js`)

8 categorias con iconos de Lucide React:
- Frenos (Disc), Motor (Cog), Suspension (Settings), Electrico (Zap)
- Transmision (Gauge), Filtros (Wind), Embrague (Wrench), Escape (Battery)

### 10.3 Productos (`products.js`)

12 productos de ejemplo con:
- `id`, `name`, `category`, `price`, `originalPrice`, `brand`
- `compatibility` (array de vehiculos compatibles)
- `rating`, `reviews`, `image` (URL de Unsplash)
- `badge` (opcional), `description`, `specs`

Funciones auxiliares:
- `getProductsByCategory(categoryId)` - Filtra por categoria
- `getProductById(id)` - Busca por ID

### 10.4 FAQ (`faqData.js`)

10 preguntas y respuestas predefinidas sobre envios, garantias, devoluciones, pagos, etc.

### 10.5 Navegacion (`navLinks.js`)

- `navLinks`: 5 items (Inicio, Categorias, Compatibilidad, FAQ, Contacto)
- `footerLinks`: 4 secciones (productos, empresa, soporte, social)

---

## 11. Responsive Design

### 11.1 Breakpoints Utilizados

| Breakpoint | Dispositivo |
|------------|-------------|
| `> 1024px` | Desktop |
| `768px - 1024px` | Tablet |
| `480px - 768px` | Mobile grande |
| `< 480px` | Mobile pequeno |

### 11.2 Comportamiento Responsive

| Componente | Desktop | Tablet | Mobile |
|------------|---------|--------|--------|
| Navbar | Links horizontales | Links horizontales | Hamburger menu |
| CategoryGrid | 4 columnas | 3 columnas | 2 -> 1 columna |
| VehicleSelector | 4 columnas + boton | 2 columnas | 1 columna |
| ProductGrid | auto-fill minmax(300px) | auto-fill | 1 columna |
| Checkout | Grid 2 columnas | 1 columna | 1 columna |
| Footer | 4 columnas | 4 columnas | 1 columna |
| CartDrawer | 420px fijo | 420px fijo | 100% ancho |

---

## 12. Flujo de Datos

```
[Usuario]
    │
    ▼
[App.jsx] ─── currentView ──► [Home | Products | Checkout]
    │
    ├──► [CartProvider] ─── items/quantity ──► [localStorage]
    │       │
    │       ├──► [Navbar] (cart count badge)
    │       ├──► [CartDrawer] (items list, totals)
    │       ├──► [ProductCard] (addItem)
    │       ├──► [ProductDetailsModal] (addItem)
    │       └──► [CheckoutPage] (items, clearCart)
    │
    ├──► [config/*.js] ─── datos estaticos ──► [Componentes]
    │
    └──► [CategoryGrid] ─── categoryId ──► [ProductList]
              │
              └──► [products.js] ─── getProductsByCategory() ──► [ProductCard]
```

---

## 13. Calculos Financieros

### 13.1 Carrito y Checkout

```js
subtotal = sumatoria(precio * cantidad) de todos los items
shipping = subtotal > 150 ? 0 : 12.99
tax = subtotal * 0.16  // IVA 16%
total = subtotal + shipping + tax
```

### 13.2 Descuentos en Productos

```js
discount = Math.round(((originalPrice - price) / originalPrice) * 100)
```

---

## 14. Validaciones (Checkout)

| Campo | Regla |
|-------|-------|
| `firstName` | Requerido |
| `lastName` | Requerido |
| `email` | Requerido + formato email (`/\S+@\S+\.\S+/`) |
| `phone` | Requerido |
| `address` | Requerido |
| `city` | Requerido |
| `state` | Requerido |
| `zipCode` | Requerido |
| `cardNumber` | Requerido + 16 digitos (sin espacios) |
| `cardName` | Requerido |
| `expiry` | Requerido + formato MM/YY (5 caracteres) |
| `cvv` | Requerido + 3-4 digitos |

---

## 15. Iconografia (Lucide React)

| Icono | Componente | Uso |
|-------|------------|-----|
| `Menu` | Navbar | Toggle menu mobile |
| `X` | Navbar, Modal, Cart | Cerrar |
| `ShoppingCart` | Navbar, ProductCard, ProductDetails | Carrito de compras |
| `Star` | HeroSection, ProductCard | Calificacion |
| `Truck` | HeroSection, VinSearch | Envio |
| `Shield` | HeroSection, VinSearch | Garantia |
| `ChevronDown` | HeroSection, FaqAccordion | Indicador de scroll/accordion |
| `Search` | VehicleSelector, VinSearch | Buscar |
| `Filter` | ProductList | Filtrar |
| `ArrowLeft` | ProductList, CheckoutPage | Navegacion hacia atras |
| `Minus` / `Plus` | ProductDetails, CartDrawer | Cantidad |
| `Trash2` | CartDrawer | Eliminar item |
| `CreditCard` | CartDrawer, CheckoutPage | Pago |
| `Lock` | CheckoutPage | Seguridad |
| `CheckCircle` | VinSearch, CheckoutPage | Confirmacion |
| `Info` | VinSearch | Informacion |
| `Globe`, `Share2`, `MessageCircle`, `Play` | Footer | Redes sociales |
| `User`, `MapPin` | CheckoutPage | Datos personales/direccion |

---

## 16. Buenas Practicas Aplicadas

1. **Separacion de concerns:** Configuracion, contexto, componentes y modulos en carpetas separadas
2. **Componentes reutilizables:** Button, Badge, Modal con props configurables
3. **BEM en CSS:** Nomenclatura consistente para selects especificos
4. **Custom Properties:** Variables CSS para colores, transiciones y sombras
5. **Context API:** Estado global del carrito sin dependencias externas
6. **Persistencia:** localStorage para mantener el carrito entre sesiones
7. **Responsive-first:** Media queries para todos los breakpoints
8. **Animaciones CSS:** Transiciones suaves en hover, entrada de modales, acordeon
9. **Separacion de datos:** Archivos de config para datos estaticos (facil mantenimiento)
10. **Validacion por paso:** Checkout con validacion incremental

---

## 17. Acceso a la Consola de Desarrollo del Navegador

### 17.1 Abrir la Consola

| Navegador | Atajo |
|-----------|-------|
| Chrome | `F12` o `Ctrl + Shift + J` |
| Firefox | `F12` o `Ctrl + Shift + K` |
| Edge | `F12` o `Ctrl + Shift + I` |

### 17.2 Comandos Utiles en Consola

```js
// Ver items del carrito (persistidos en localStorage)
JSON.parse(localStorage.getItem('motorhub-cart'))

// Limpiar el carrito desde consola
localStorage.removeItem('motorhub-cart')
location.reload()

// Verificar estado de React DevTools
// Instalar extension: "React Developer Tools" en Chrome/Firefox

// Inspeccionar componentes
// Pestaña "Components" en React DevTools
```

### 17.3 Pestañas Utiles del DevTools

| Pestaña | Uso |
|---------|-----|
| **Elements** | Inspeccionar HTML/CSS, modificar estilos en vivo |
| **Console** | Ver logs, errores, ejecutar JavaScript |
| **Network** | Monitorear requests de imagenes (Unsplash) |
| **Application** | Ver/Modificar localStorage (`motorhub-cart`) |
| **Lighthouse** | Auditar rendimiento, accesibilidad, SEO |

---

## 18. Scripts NPM Detallados

| Script | Comando | Descripcion |
|--------|---------|-------------|
| `dev` | `vite` | Inicia el HMR server en puerto 3000 con apertura automatica del navegador |
| `build` | `vite build` | Genera optimizado bundle en `./dist` con code-splitting y minificacion |
| `preview` | `vite preview` | Sirve el build de produccion localmente para verificacion |

---

*Documentacion generada para el proyecto MotorHub v1.0.0*
*Tecnologias: React 19 + Vite 8 + Tailwind CSS 4*
