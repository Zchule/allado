# Spec: Home con mapa a pantalla completa

## Objective

Reemplazar el Home móvil actual (feed vertical con mini-mapa) por una experiencia centrada en descubrimiento visual: mapa a pantalla completa, marcadores de precio estilo Airbnb, filtros rápidos y carrusel horizontal conectado a los marcadores visibles.

**Usuario:** comprador explorando productos cercanos en su barrio (datos mock, sin GPS real).

**Historias:**
- Como comprador, quiero ver el mapa al abrir Home para descubrir qué hay cerca de mí.
- Como comprador, quiero tocar un marcador y ver el producto en el carrusel inferior.
- Como comprador, quiero deslizar el carrusel para explorar otros productos cercanos.
- Como comprador, quiero filtrar por distancia o condición sin salir del mapa.

## Tech Stack

| Capa | Tecnología |
|------|------------|
| Framework | React 19 |
| Build | Vite 6 |
| Lenguaje | TypeScript 5.8 |
| Estilos | Tailwind CSS 4 |
| Iconos | lucide-react |

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # tsc --noEmit
npm run build    # dist/
```

## Project Structure

```
src/
├── components/
│   ├── MapScreen.tsx          # Home móvil (mapa full-screen)
│   └── map/
│       ├── MapSearchOverlay.tsx
│       ├── MapPriceMarker.tsx
│       ├── MapProductCarousel.tsx
│       └── MapLocateButton.tsx
├── lib/
│   └── mapUtils.ts            # Colores, filtros, price labels
├── types/index.ts             # MapPinPosition en Product
└── data/index.ts              # mapPosition por producto mock
docs/specs/home-full-map.md    # Este documento
```

## Code Style

```tsx
import { Product } from '../types';
import { formatPriceLabel, getMarkerColor } from '../lib/mapUtils';

export default function MapPriceMarker({ product, isSelected, onClick }: Props) {
  const color = getMarkerColor(product.category);
  // ...
}
```

- Componentes: `export default function ComponentName`
- Utilidades puras en `src/lib/`
- Subcomponentes de mapa en `src/components/map/`

## Testing Strategy

- Sin tests automatizados (estado actual del prototipo)
- Verificación: `npm run lint` + `npm run build`
- Checklist manual en viewport móvil (`lg:hidden`)

## Boundaries

- **Always:** datos mock, distancia visible, bottom nav intacta, lint/build tras cambios
- **Ask first:** refactor grande de App.tsx, mapa real (Mapbox/Leaflet), cambios desktop
- **Never:** feed vertical en Home, pagos, chat real

## Success Criteria

- [ ] Tab Home muestra mapa full-screen sin scroll vertical del feed antiguo
- [ ] Header flotante: barrio, avatar, search "Buscar cerca de ti...", chips de filtro
- [ ] Marcadores con precio en `Bs.` y color por categoría
- [ ] Tap en marcador → resalta pin + actualiza carrusel
- [ ] Swipe horizontal en carrusel → cambia producto activo + resalta marcador
- [ ] "Ver detalle" abre DetailScreen
- [ ] Search submit → navega a Explore con query
- [ ] `npm run lint` y `npm run build` pasan

## Open Questions

- Ninguna pendiente para v1 (mapa simulado, solo móvil).
