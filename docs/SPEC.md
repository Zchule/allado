# Spec: AlLado - Descubrimiento Local

## Objective

**AlLado** es un prototipo de marketplace hyper-local para descubrir, explorar y contactar vendedores en tu barrio. Incluye flujo de onboarding, mapa con marcadores, chat simulado con vendedores y publicación de artículos.

La app presenta dos layouts:
- **Móvil:** Home con mapa a pantalla completa (`MapScreen`), navegación por tabs inferiores.
- **Desktop:** layout split-pane con sidebar, mapa interactivo y panel de detalle.

Ver spec detallada: [`docs/specs/home-full-map.md`](specs/home-full-map.md).

**Usuario objetivo:** explorar el flujo de producto sin backend real. Todos los datos son mock.

**Criterios de éxito:**
- Estructura de carpetas predecible y documentada
- `npm run dev` levanta la app en `http://localhost:3000` sin errores
- `npm run lint` pasa (`tsc --noEmit`)
- `npm run build` genera `dist/` sin errores
- UI y comportamiento idénticos al estado actual

## Tech Stack

| Capa | Tecnología |
|------|------------|
| Runtime | Node.js 22+ |
| Framework | React 19 |
| Build | Vite 6 |
| Lenguaje | TypeScript 5.8 |
| Estilos | Tailwind CSS 4 (`@tailwindcss/vite`) |
| Iconos | lucide-react |
| Origen | Google AI Studio scaffold |

## Commands

```bash
npm install              # Instalar dependencias
npm run dev              # Dev server → http://localhost:3000
npm run build            # Build de producción → dist/
npm run preview          # Preview del build
npm run lint             # Typecheck (tsc --noEmit)
npm run clean            # Borra dist/ y server.js
```

## Project Structure

```
allado/
├── docs/
│   └── SPEC.md              # Especificación del proyecto (este documento)
├── src/
│   ├── main.tsx             # Entry point React
│   ├── App.tsx              # Orquestador de estado y routing móvil/desktop
│   ├── index.css            # Tailwind import
│   ├── components/          # Pantallas y UI
│   │   ├── map/             # MapSearchOverlay, MapPriceMarker, MapProductCarousel, MapLocateButton
│   │   ├── ExploreScreen.tsx
│   │   ├── MapScreen.tsx    # Home móvil (mapa full-screen)
│   │   ├── DetailScreen.tsx
│   │   ├── ChatModal.tsx
│   │   ├── SavedScreen.tsx
│   │   ├── PublishScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   ├── OnboardingFlow.tsx
│   │   └── PhoneContainer.tsx
│   ├── types/
│   │   └── index.ts         # Seller, Product, Message, ChatSession
│   └── data/
│       └── index.ts         # Mock sellers, products, getCarlosResponse()
├── assets/                  # Placeholder AI Studio (sin assets locales aún)
├── index.html
├── metadata.json            # Metadatos AI Studio
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## Code Style

- Componentes: `export default function ComponentName`
- Tipos compartidos en `src/types/`, datos mock en `src/data/`
- Imports relativos desde componentes: `../types`, `../data`
- Alias `@/` apunta a `src/` (disponible para uso futuro)

Ejemplo de import en componente:

```tsx
import { Product } from '../types';
import { getCarlosResponse } from '../data';
```

## Testing Strategy

- **Estado actual:** sin tests automatizados
- **Verificación manual:** dev server + navegación por tabs móvil/desktop + chat simulado
- **Verificación automática existente:** `npm run lint` y `npm run build`

## Boundaries

- **Always:** correr `lint` y `build` tras cambios estructurales; mantener imports resolviendo correctamente
- **Ask first:** refactor de `App.tsx`, eliminar dependencias, añadir backend/Gemini real, cambios de copy o diseño
- **Never:** modificar clases Tailwind/JSX de pantallas, alterar datos mock visibles, commitear `.env` con secrets

## Success Criteria

- [ ] `docs/SPEC.md` y `README.md` documentan el proyecto
- [ ] `src/types/` y `src/data/` contienen los módulos compartidos
- [ ] `npm run lint` sin errores
- [ ] `npm run build` exitoso
- [ ] App funcional en `http://localhost:3000` con UI sin cambios

## Open Questions

- Integración futura con Gemini API (declarada en `metadata.json` pero no implementada)
- Tests automatizados (Vitest/Playwright) — fuera de scope actual
- Refactor de `App.tsx` (~818 líneas) — pendiente de aprobación
