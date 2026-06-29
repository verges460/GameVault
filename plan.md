# GameVault 🎮 — Plan de Desarrollo

## Descripción

**GameVault** es una SPA profesional para administrar una biblioteca personal de videojuegos. Desarrollada con React, ofrece una experiencia moderna, intuitiva y visualmente atractiva similar a plataformas como Steam, Xbox o PlayStation Store, pero enfocada en la organización personal de los juegos del usuario.

---

## Tecnologías

| Tecnología | Versión | Propósito |
|---|---|---|
| React | ^19 | Framework UI |
| React Router DOM | ^6 | Navegación SPA |
| Bootstrap | ^5 | CSS Framework (grid, componentes, dark theme) |
| React Icons | ^5 | Iconografía profesional |
| Axios | ^1 | Cliente HTTP para API externa |
| FreeToGame API | — | API pública para poblar biblioteca inicial |

---

## Estructura del proyecto

```
src/
├── components/
│   ├── Navbar.js            — Barra superior con logo, búsqueda, navegación
│   ├── GameCard.js          — Tarjeta visual de cada juego
│   ├── GameGrid.js          — Grid responsivo con filtros y búsqueda
│   ├── GameForm.js          — Modal para crear/editar juegos
│   ├── GameDetail.js        — Vista detalle del juego
│   ├── ConfirmModal.js      — Modal de confirmación para eliminar
│   ├── LoadingSpinner.js    — Spinner animado
│   ├── ErrorAlert.js        — Alerta de error reusable
│   ├── EmptyState.js        — Mensaje visual sin juegos
│   └── StatsBar.js          — Estadísticas (total, por estado)
├── hooks/
│   ├── useLocalStorage.js   — Hook genérico para localStorage
│   └── useGames.js          — Hook principal CRUD + API + persistencia
├── services/
│   ├── gameApi.js           — Axios para FreeToGame API
│   └── storageService.js    — Lectura/escritura localStorage
├── utils/
│   ├── constants.js         — Enums, colores, iconos
│   ├── validators.js        — Validación de formularios
│   └── sanitizers.js        — Sanitización de inputs
├── styles/
│   └── custom.css           — Tema oscuro, animaciones, glassmorphism
├── App.js                   — Layout principal + React Router
├── App.css                  — (reemplazado por custom.css)
└── index.js                 — Entry point
```

---

## Modelo de datos (Game)

```js
{
  id: string,            // UUID
  title: string,         // Título del juego
  platform: string,      // PC | PlayStation | Xbox | Nintendo | Mobile | Other
  genre: string,         // Action | Adventure | RPG | Strategy | Shooter | Sports | Simulation | Horror | Fighting | Other
  status: string,        // pending | playing | completed | abandoned
  rating: number,        // 1-5
  cover: string,         // URL de portada
  notes: string,         // Notas personales
  addedAt: string,       // ISO date
  apiId: number | null   // ID de FreeToGame API
}
```

---

## Funcionalidades

| Operación | Implementación |
|---|---|
| **Crear** | Modal con formulario validado, sanitización, prevención de duplicados |
| **Leer** | Grid con filtros por estado/búsqueda, ordenamiento, vista detalle |
| **Actualizar** | Mismo modal, precargado con datos existentes |
| **Eliminar** | Modal de confirmación antes de borrar |

### API Externa (FreeToGame)
- `GET https://www.freetogame.com/api/games`
- Sin API key requerida
- Se usa para poblar biblioteca inicial si no hay datos locales
- try/catch + loading states + fallback silencioso

---

## Diseño visual

- **Tema oscuro**: Fondo `#0a0a14`, glassmorphism, blur effects
- **Acentos**: Gradiente púrpura/rosa neón (`#6c5ce7 → #fd79a8`)
- **Tipografía**: `'Orbitron'` (títulos) + `'Inter'` (cuerpo) — Google Fonts
- **Estados**: Badges de colores (pendiente gris, jugando verde, completado azul, abandonado rojo)
- **Rating**: Estrellas interactivas
- **Animaciones**: Fade-in, hover zoom, transiciones suaves
- **Responsive**: 1-4 columnas según viewport

---

## Seguridad

- Validación en tiempo real de formularios
- Sanitización: trim, escape HTML, límite de caracteres
- Prevención de duplicados (título + plataforma)
- Confirmación antes de eliminar
- Manejo de errores con try/catch + feedback visual

---

## Vistas (React Router)

| Ruta | Componente | Descripción |
|---|---|---|
| `/` | GameGrid | Biblioteca principal |
| `/game/:id` | GameDetail | Detalle del juego |
| `/add` | GameForm | Añadir juego |
| `/edit/:id` | GameForm | Editar juego |

---

## Pipeline de implementación

1. ✅ Instalación de dependencias
2. ✅ Configuración de HTML y estilos globales
3. ✅ Utilidades (constants, validators, sanitizers)
4. ✅ Persistencia y API (hooks + services)
5. ✅ Componentes UI
6. ✅ Routing y App shell
7. ✅ Verificación y build

---

*Plan generado el 28/06/2026 — Proyecto GameVault*
