# AlLado — Guía para Agentes

## Visión del producto

**AlLado** es un marketplace hyper-local para descubrir productos cercanos en tu barrio o zona.

> Todo lo que necesitas podría estar a unas cuadras.

**Estado actual:** prototipo frontend con datos mock. No requiere backend ni API keys para desarrollo local.

**No es** un ecommerce tradicional. La propuesta es cercanía y descubrimiento — más Airbnb o Google Maps que un catálogo de productos.

---

## Principios de producto

Aplica estos principios en toda implementación de UI:

1. **Proximity First** — La distancia debe ser visible siempre (`300m`, `800m`, `A 5 min caminando`).
2. **Discovery Before Catalog** — Home centrado en mapa + carrusel horizontal. No feed vertical largo ni múltiples secciones en Home.
3. **Trust Visible** — Rating del vendedor, perfil, condición del producto, tiempo en plataforma.
4. **Simplicity** — Acciones core en pocos pasos: buscar, descubrir, guardar, publicar, contactar.

**Regla de diseño:**

> Si una decisión de diseño no ayuda a descubrir algo cerca del usuario, probablemente no pertenece a AlLado.

---

## Alcance MVP

### Comprador (in scope)

- Ver productos cercanos
- Buscar y filtrar
- Guardar favoritos
- Contactar vendedor

### Vendedor (in scope)

- Publicar producto
- Editar producto
- Eliminar producto
- Compartir producto

### Fuera de scope

No implementar sin pedido explícito:

- Pagos
- Chat interno real
- Logística de entrega

El contacto es directo con el vendedor.

### IA

**MVP futuro:** reconocimiento de producto, sugerencia de categoría y descripción.

**Más adelante:** búsqueda semántica, recomendaciones, alertas personalizadas.

### Nota del prototipo

El repo incluye chat simulado (`ChatModal`, respuestas en `src/data/`) como demo de UI. No confundir con el scope de producto.

---

## Arquitectura de pantallas

| Tab | Componente | Propósito |
|-----|------------|-----------|
| Home | `MapScreen` | Mapa full-screen, marcadores de precio, carrusel de productos |
| Explore | `ExploreScreen` | Búsqueda, categorías, filtros, ordenamiento |
| Publish | `PublishScreen` | Flujo de publicación de producto |
| Saved | `SavedScreen` | Productos guardados |
| Profile | `ProfileScreen` | Cuenta, publicaciones, reputación |

**Onboarding:** 4 pantallas en `OnboardingFlow.tsx` — valor, cercanía, intereses, ubicación.

**Estado global y routing:** `src/App.tsx` (~818 líneas). Refactor requiere aprobación.

**Layouts:**

- **Móvil:** navegación por tabs inferiores dentro de `PhoneContainer`.
- **Desktop:** split-pane con sidebar, mapa y panel de detalle.

---

## Stack y comandos

| Capa | Tecnología |
|------|------------|
| Framework | React 19 |
| Build | Vite 6 |
| Lenguaje | TypeScript 5.8 |
| Estilos | Tailwind CSS 4 |
| Iconos | lucide-react |

**Requisitos:** Node.js 22+

```bash
npm install          # Instalar dependencias
npm run dev          # Servidor de desarrollo → http://localhost:3000
npm run build        # Build de producción → dist/
npm run lint         # Typecheck (tsc --noEmit)
npm run preview      # Preview del build
npm run clean        # Borra dist/ y server.js
```

Tras cambios estructurales, ejecuta `npm run lint` y `npm run build`.

---

## Estructura y convenciones de código

```
src/
├── main.tsx             # Entry point
├── App.tsx              # Estado global, routing móvil/desktop
├── index.css            # Tailwind import
├── components/          # Una pantalla por archivo
│   ├── map/             # Subcomponentes del Home (overlay, marcadores, carrusel)
│   ├── ExploreScreen.tsx
│   ├── MapScreen.tsx    # Home móvil (mapa full-screen)
│   ├── DetailScreen.tsx
│   ├── ChatModal.tsx
│   ├── SavedScreen.tsx
│   ├── PublishScreen.tsx
│   ├── ProfileScreen.tsx
│   ├── OnboardingFlow.tsx
│   └── PhoneContainer.tsx
├── types/index.ts       # Product, Seller, Message, ChatSession
└── data/index.ts        # Mock data y respuestas de chat simulado
```

**Convenciones:**

- Componentes: `export default function ComponentName`
- Tipos compartidos en `src/types/`, datos mock en `src/data/`
- Imports relativos desde componentes: `../types`, `../data`
- Alias `@/` apunta a `src/` (disponible para uso futuro)

```tsx
import { Product } from '../types';
import { getCarlosResponse } from '../data';
```

---

## Guía visual y UX

### Paleta de colores

| Rol | Nombre | HEX |
|-----|--------|-----|
| Primary | Azul AlLado | `#2563FF` |
| Secondary | Azul Profundo | `#0B132B` |
| Tertiary | Verde Menta | `#22C55E` |
| Accent | Naranja AlLado | `#FF7A00` |
| Purple | Morado | `#8B5CF6` |
| Light Gray | Gris Claro | `#F3F4F6` |
| Dark Gray | Gris Oscuro | `#1F2937` |

### Tipografía

- **Primaria:** Manrope
- **Secundaria:** Inter

### Sistema de distancia

Prioridad al mostrar distancia:

1. Metros/kilómetros (`300m`, `1.2 km`)
2. Tiempo caminando (`5 min caminando`)
3. Barrio o zona

### Marcadores de mapa

Estilo Airbnb con precio visible (`Bs. 25`, `Bs. 85`) y color por categoría:

| Categoría | Color |
|-----------|-------|
| Tecnología | Azul |
| Hogar | Verde |
| Ofertas / Promociones | Naranja |
| Deportes | Morado |

### Componentes clave

- **Product Card:** imagen, nombre, precio, distancia, icono de favorito.
- **Filter Chip:** redondeado, fácil de tocar (`< 500m`, `< 1km`, `Nuevo`, `Usado`).
- **Bottom Navigation:** Home, Explore, Publish, Saved, Profile.

### Tono de copy

Escribe en **español**, tono natural, cercano, claro y humano.

- Bien: *"Encontramos opciones cerca de ti."*
- Bien: *"Esta bicicleta está a 800m."*
- Evitar: *"Resultados geolocalizados encontrados."*
- Evitar: jerga técnica, mensajes fríos, lenguaje formal de marketplace.

---

## Prototipo vs diseño objetivo

El prototipo actual difiere del diseño objetivo en puntos que debes conocer:

1. **Phone mockup:** `design.md` pide mapa a pantalla completa sin mockup de teléfono en Home. El prototipo usa `PhoneContainer` en vista móvil. Nuevas features deben **avanzar hacia** el diseño objetivo, no reforzar el mockup.
2. **Chat simulado:** existe en código (`ChatModal`, `src/data/`) pero el PRD marca chat interno como fuera de scope de producto.
3. **Geolocalización:** simulada en "Barrio Equipetrol". No asumir GPS real.

---

## Boundaries para agentes

| Acción | Política |
|--------|----------|
| Correr `lint` y `build` tras cambios estructurales | **Always** |
| Mantener datos mock funcionales | **Always** |
| Alinear nuevas pantallas con principios de `contexto/design.md` | **Always** |
| Refactor de `App.tsx`, eliminar dependencias, backend/Gemini real | **Ask first** |
| Cambios masivos de copy o diseño visual | **Ask first** |
| Pagos, chat real, delivery | **Never** |
| Commitear `.env` con secrets | **Never** |

---

## Referencias

- [contexto/design.md](contexto/design.md) — diseño detallado por pantalla, componentes y UX writing
- [contexto/PRD.md](contexto/PRD.md) — requisitos, alcance MVP y métricas de éxito
- [README.md](README.md) — setup rápido y scripts
- [docs/SPEC.md](docs/SPEC.md) — spec técnica, convenciones y criterios de éxito
