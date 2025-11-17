# Weatherly - Aplicación de Clima ☀️

Una aplicación de clima construida con [Next.js](https://nextjs.org) que permite consultar el clima actual de cualquier ciudad del mundo.

## Características

- **Información Completa**: Temperatura, sensación térmica, humedad y velocidad del viento
- **Búsqueda Global**: Consulta el clima de cualquier ciudad del mundo
- **Responsive**: Diseño adaptable a todos los dispositivos
- **Manejo de Errores**: Validación y mensajes de error claros
- **Testeado**: Pruebas unitarias completas con Jest y React Testing Library

## Inicio Rápido

### Prerequisitos

- Node.js 18+ instalado
- npm o yarn como gestor de paquetes
- Una cuenta gratuita en [OpenWeatherMap](https://openweathermap.org/api)

### Instalación

1. **Clona el repositorio** (o descarga los archivos)

```bash
git clone <url-del-repositorio>
cd weatherly
```

2. **Instala las dependencias**

```bash
npm install
```

3. **Configura tu API Key**

Obtén una clave de API gratuita de [OpenWeatherMap](https://openweathermap.org/api). Crea un archivo `.env.local` en la raíz del proyecto:

```bash
NEXT_PUBLIC_OPENWEATHER_API_KEY=tu_clave_de_api_aqui
```

4. **Inicia el servidor de desarrollo**

```bash
npm run dev
```

5. **Abre tu navegador**

Visita [http://localhost:3000](http://localhost:3000) para ver la aplicación en acción.

## Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia el servidor de desarrollo en http://localhost:3000

# Producción
npm run build        # Crea un build optimizado de producción
npm start            # Inicia el servidor de producción

# Testing
npm test             # Ejecuta las pruebas unitarias
npm run test:coverage # Ejecuta las pruebas con reporte de cobertura (requiere 80%+)

# Linting
npm run lint         # Ejecuta ESLint para verificar el código
```

## Testing

El proyecto incluye pruebas unitarias completas que verifican:

- Renderizado correcto del componente
- Búsqueda exitosa de clima
- Manejo de errores (ciudad no encontrada, API key inválida)
- Funcionamiento del campo de entrada y botón
- Estados de carga
- Limpieza de resultados previos

Para ejecutar las pruebas:

```bash
npm test
```

Para ver el reporte de cobertura:

```bash
npm run test:coverage
```

El proyecto requiere un mínimo de **80% de cobertura** en:

- Branches (ramas)
- Functions (funciones)
- Lines (líneas)
- Statements (declaraciones)

## Tecnologías

- **[Next.js 16](https://nextjs.org/)** - Framework de React con App Router
- **[React 19](https://react.dev/)** - Biblioteca de UI
- **[TypeScript](https://www.typescriptlang.org/)** - Tipado estático
- **[Tailwind CSS v4](https://tailwindcss.com/)** - Framework de CSS utility-first
- **[Jest](https://jestjs.io/)** - Framework de testing
- **[React Testing Library](https://testing-library.com/react)** - Utilidades de testing
- **[OpenWeatherMap API](https://openweathermap.org/api)** - API de datos meteorológicos

## Estructura del Proyecto

```
weatherly/
├── app/
│   ├── __tests__/
│   │   └── page.test.tsx      # Pruebas unitarias
│   ├── globals.css            # Estilos globales y animaciones
│   ├── layout.tsx             # Layout raíz de la aplicación
│   └── page.tsx               # Componente principal de clima
├── public/                    # Archivos estáticos
├── .env.local                 # Variables de entorno (no incluido en git)
├── jest.config.js             # Configuración de Jest
├── jest.setup.js              # Setup de Jest
├── next.config.ts             # Configuración de Next.js
├── package.json               # Dependencias y scripts
├── tailwind.config.ts         # Configuración de Tailwind
└── tsconfig.json              # Configuración de TypeScript
```

## Datos Mostrados

Para cada ciudad consultada, la aplicación muestra:

- **Nombre de la ciudad** (según la API)
- **Temperatura actual** (en grados Celsius)
- **Sensación térmica**
- **Humedad** (porcentaje)
- **Velocidad del viento** (en km/h)
- **Descripción del clima** (en español)

## Variables de Entorno

| Variable                          | Descripción               | Requerida |
| --------------------------------- | ------------------------- | --------- |
| `NEXT_PUBLIC_OPENWEATHER_API_KEY` | API key de OpenWeatherMap | Sí        |

## Notas

- La API de OpenWeatherMap tiene un límite de 60 llamadas por minuto en el plan gratuito
- Los datos del clima se obtienen en tiempo real
- La aplicación usa unidades métricas (Celsius, km/h)
- Los textos están en español

## Prueba Técnica

Este proyecto fue desarrollado como solución a una prueba técnica que requería:

Interfaz de usuario intuitiva con campo de búsqueda
Integración con API de clima (OpenWeatherMap)
Visualización de temperatura, humedad y descripción
Manejo de errores para ciudades inválidas
Pruebas unitarias completas
Coverage mínimo del 80%

## Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

