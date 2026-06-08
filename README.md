# AlLado — Descubrimiento Local

Prototipo de marketplace hyper-local para descubrir, explorar y contactar vendedores en tu barrio. Incluye onboarding interactivo, mapa con marcadores, chat simulado con vendedores y publicación de artículos.

Generado originalmente en [Google AI Studio](https://ai.studio/apps/8e73e68f-1bf6-4eaa-a9ca-70fcb232d556). Todos los datos son mock — no requiere backend ni API keys para desarrollo local.

## Stack

| Capa | Tecnología |
|------|------------|
| Framework | React 19 |
| Build | Vite 6 |
| Lenguaje | TypeScript 5.8 |
| Estilos | Tailwind CSS 4 |
| Iconos | lucide-react |

## Estructura del proyecto

```
allado/
├── docs/
│   └── SPEC.md          # Especificación completa del proyecto
├── src/
│   ├── main.tsx         # Entry point
│   ├── App.tsx          # Estado global y routing
│   ├── components/      # Pantallas (Home, Explore, Map, Chat, etc.)
│   ├── types/           # Tipos TypeScript (Product, Seller, Message)
│   └── data/            # Datos mock y respuestas de chat simuladas
├── assets/              # Placeholder para assets locales
├── index.html
├── package.json
└── vite.config.ts
```

Para detalle de arquitectura, convenciones y límites del proyecto, ver [docs/SPEC.md](docs/SPEC.md).

## Cómo correrlo

**Requisitos:** Node.js 22+

```bash
# 1. Instalar dependencias
npm install

# 2. Arrancar servidor de desarrollo
npm run dev
```

Abrir en el navegador: **http://localhost:3000**

## Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo en puerto 3000 |
| `npm run build` | Build de producción → `dist/` |
| `npm run preview` | Preview del build |
| `npm run lint` | Typecheck con TypeScript |
| `npm run clean` | Borra `dist/` y `server.js` |

## Notas

- **Chat simulado:** las respuestas del vendedor Carlos M. son generadas localmente en `src/data/`. No se necesita `GEMINI_API_KEY` para explorar la UI.
- **Layouts:** la app tiene vista móvil (contenedor tipo teléfono) y vista desktop (split-pane con mapa).
- **Geolocalización:** el prototipo simula ubicación en "Barrio Equipetrol".

## Próximos pasos

- Integración con Gemini API (declarada en `metadata.json`)
- Tests automatizados (Vitest / Playwright)
- Refactor de `App.tsx` en subcomponentes
