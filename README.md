# NASA Asteroides Dashboard

Dashboard interactivo para visualizar datos de asteroides cercanos a la Tierra utilizando la API de NASA. Desarrollado con Vue 3 y Chart.js, este proyecto presenta una interfaz espacial moderna con gráficos dinámicos, filtros en tiempo real y diseño responsivo.

## Características

- Visualización de asteroides detectados en los últimos 7 días
- Imagen astronómica del día (APOD) como fondo dinámico
- Cuatro tipos de gráficos interactivos (barras, dispersión, líneas)
- Filtros de búsqueda, peligrosidad y ordenamiento
- Paginación de resultados
- Diseño completamente responsivo
- Navegación por teclado y soporte para lectores de pantalla
- Pruebas unitarias con Vitest

## Tecnologías Utilizadas

- **Vue 3** - Framework principal con Composition API
- **Vite** - Bundler y entorno de desarrollo
- **Chart.js / vue-chartjs** - Visualización de datos
- **Axios** - Cliente HTTP para APIs
- **date-fns** - Manipulación de fechas
- **Font Awesome** - Iconografía
- **Vitest** - Pruebas unitarias
- **CSS Grid / Flexbox** - Diseño responsivo

## Estructura del Proyecto

```
src/
├── assets/              # Estilos globales
├── components/          # Componentes Vue organizados por dominio
│   ├── common/          # Componentes reutilizables (carga, error, fondo)
│   ├── dashboard/       # Componentes del dashboard (header, stats, filtros)
│   ├── charts/          # Componentes de gráficos (barra, dispersión, línea)
│   ├── table/           # Componentes de tabla y paginación
│   └── layout/          # Componentes de layout (footer)
├── composables/         # Lógica reutilizable (fetch, filtros, datos gráficos)
└── test/                # Pruebas unitarias
    ├── components/      # Pruebas de componentes UI
    └── composables/     # Pruebas de lógica
```

## Instalación y Configuración

### Requisitos Previos

- Node.js (v20.19.0 o superior)
- npm (incluido con Node.js)

### Pasos de Instalación

1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/nasa-asteroides-dashboard.git
cd nasa-space-dashboard
```

2. Instalar dependencias
```bash
npm install
```

3. Configurar variable de entorno (opcional)
```bash
# Crear archivo .env en la raíz
VITE_NASA_API_KEY=tu_api_key_aqui
```

Nota: El proyecto incluye una API key de demostración. Para uso en producción, se recomienda obtener tu propia key en [api.nasa.gov](https://api.nasa.gov).

### Ejecutar en Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Construir para Producción

```bash
npm run build
npm run preview
```

## Enfoque Adoptado

### Arquitectura Modular

El proyecto se organizó siguiendo principios de separación de responsabilidades:

1. **Composables**: Toda la lógica de negocio se extrajo a composables reutilizables:
   - `useNasaData`: Maneja las peticiones a la API y estados de carga
   - `useAsteroidFilters`: Centraliza filtros, búsqueda y paginación
   - `useChartData`: Transforma los datos para los diferentes gráficos

2. **Componentes UI**: Cada elemento visual es un componente independiente con sus propios estilos, lo que facilita el mantenimiento y las pruebas.

3. **Estilos**: Se utilizó CSS vanilla con selectores scoped para evitar conflictos, organizado por componente y complementado con estilos globales.

### Decisiones Técnicas

- **API de NASA**: Se eligió la API NeoWs (Near Earth Object Web Service) por la riqueza de datos y la API APOD para mejorar la experiencia visual.
- **Chart.js**: Se seleccionó por su simplicidad, rendimiento y buena integración con Vue.
- **Vitest**: Se optó por Vitest sobre Jest por su integración nativa con Vite y mejor rendimiento.
- **Accesibilidad**: Se implementaron atributos ARIA y navegación por teclado desde el inicio, no como un añadido posterior.

### Flujo de Datos

1. El composable `useNasaData` obtiene los datos al montar la aplicación
2. Los datos crudos se pasan a `useAsteroidFilters` que maneja los filtros
3. `useChartData` recibe los datos filtrados y genera configuraciones para los gráficos
4. Los componentes UI reciben props y emiten eventos para mantener el flujo unidireccional

## Suposiciones Realizadas

- La API de NASA responde con datos en el formato esperado (estructura de `near_earth_objects` y `close_approach_data`)
- Los asteroides sin datos de velocidad o tamaño se muestran con valores por defecto (0)
- La imagen APOD siempre está disponible o se muestra un fondo gradiente
- El usuario tiene conexión a internet para consumir las APIs
- Los navegadores objetivo soportan CSS Grid y Flexbox

## Problemas Conocidos y Limitaciones

- La API de NASA tiene un límite de 1000 peticiones por hora por API key
- En dispositivos muy pequeños, los gráficos pueden verse comprimidos
- El ordenamiento por tamaño puede ser inexacto para asteroides con rangos muy amplios
- Algunos iconos de Font Awesome requieren la versión 6 (el proyecto usa FA6)

## Capturas de Pantalla

### Estado de Carga
![Carga inicial](screenshots/EstadoCarga.png)

*La pantalla de carga muestra un spinner animado mientras se obtienen los datos de la NASA.*

### Vista Principal - Carga Inicial
![Dashboard](screenshots/DashboardDatos.png)

*Dashboard completamente cargado mostrando estadísticas, gráficos y tabla de asteroides.*

### Filtros Aplicados
![Filtros](screenshots/FiltroPeligrosoVelocidad.png)

*Ejemplo de filtrado mostrando solo asteroides peligrosos ordenados por velocidad.*

### Adaptativo Responsivo

<img src="screenshots/AdaptadoMovil.png" width="300" alt="Pantalla vertical">

*Visto desde una pantalla pequeña*

### Error de Conexión

![Error](screenshots/Error.png)

*Si no es posible recuperar la informacion de la API*


## Pruebas

El proyecto incluye pruebas unitarias para verificar el funcionamiento correcto de componentes y lógica.

### Ejecutar Pruebas

```bash
# Ejecutar todas las pruebas
npm run test

# Modo watch (útil durante desarrollo)
npm run test:watch

# Ver cobertura de código
npm run test:coverage
```

### Cobertura Actual

- 7 suites de prueba
- 23 pruebas unitarias
- Cobertura completa de composables principales
- Pruebas de interacción en componentes UI

## Mejoras Futuras

- Implementar caché de datos para reducir peticiones a la API
- Añadir selector de rango de fechas personalizado
- Exportar datos de la tabla a CSV
- Más opciones de visualización (gráfico de pastel por peligrosidad)

## Créditos

Desarrollado por I.S.C Luis Miguel Conde como prueba técnica para puesto Front-End Developer.

- Datos proporcionados por [NASA Open APIs](https://api.nasa.gov)
- Iconos por [Font Awesome](https://fontawesome.com)
- Gráficos con [Chart.js](https://www.chartjs.org)

---

**Nota**: Este proyecto fue desarrollado específicamente para demostrar habilidades en Vue 3, visualización de datos, diseño responsivo y pruebas unitarias. El código está organizado siguiendo las mejores prácticas de la industria y es completamente funcional.

---
