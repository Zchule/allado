# AlLado — Design.md

## Product Overview

### Product Name
AlLado

### Tagline
> Todo lo que necesitas podría estar a unas cuadras.

### Vision

AlLado ayuda a las personas a descubrir productos cercanos dentro de su barrio o zona.

La aplicación busca reducir el tiempo de búsqueda, aumentar la confianza al comprar y facilitar el descubrimiento de productos que muchas veces ya existen cerca del usuario.

AlLado no es un marketplace tradicional. Su propuesta principal es la cercanía y el descubrimiento de lo que hay alrededor.

---

## Problem Statement

Muchas veces buscamos algo que necesitamos sin saber que probablemente ya existe cerca de nosotros, a solo unas cuadras.

Las plataformas actuales no ayudan a descubrir fácilmente esas opciones cercanas y terminamos perdiendo tiempo revisando publicaciones lejanas o poco relevantes.

Al final, algo tan simple como encontrar o comprar algo cerca todavía no se siente rápido, cercano ni natural.

---

## Design Principles

### 1. Proximity First

La distancia debe ser visible durante toda la experiencia.

Examples:

- `A 300 metros`
- `A 800 metros`
- `A 5 minutos caminando`

### 2. Discovery Before Catalog

El usuario debe sentir que está descubriendo lo que existe cerca de él.

La experiencia debe parecerse más a Airbnb o Google Maps que a un ecommerce tradicional.

### 3. Trust Visible

La confianza debe estar presente en los puntos clave de decisión.

Elements:

- Seller rating
- Seller profile
- Time on platform
- Published products
- Product condition

### 4. Simplicity

Las acciones principales deben requerir pocos pasos.

Core actions:

- Search
- Discover
- Save
- Publish
- Contact

---

## Information Architecture

### Main Navigation

| Section | Purpose |
|---|---|
| Home | Discover nearby products |
| Explore | Search specific products |
| Publish | Publish a product |
| Saved | View saved products |
| Profile | Manage account and listings |

---

## Home Screen

### Goal

Permitir que el usuario descubra productos cercanos de forma visual, rápida e intuitiva.

### Layout

#### Header

- Current location
- Search bar
- Filter button

Suggested copy:

```text
Buscar cerca de ti...
```

#### Quick Filters

- `< 500m`
- `< 1km`
- `< 3km`
- `< 5km`
- `Nuevo`
- `Usado`
- `Categoría`
- `Precio`

#### Interactive Map

The map is the main experience.

Guidelines:

- The map should occupy most of the screen.
- Do not place a phone mockup inside the app screen.
- Do not show a long vertical feed on Home.
- Do not overload Home with multiple content sections.
- The map should immediately communicate proximity.

#### Product Markers

Inspired by Airbnb price markers.

Examples:

```text
Bs. 25
Bs. 85
Bs. 120
Bs. 450
```

Each marker may use a category color.

Suggested category colors:

| Category | Color |
|---|---|
| Technology | Blue |
| Home | Green |
| Offers / Promotions | Orange |
| Sports | Purple |

#### Product Carousel

A horizontal product carousel should appear below the map.

Each product card must show:

- Product image
- Product name
- Price
- Distance
- Favorite icon

The carousel should be connected to the visible map markers.

---

## Explore Screen

### Goal

Permitir que el usuario busque algo específico.

### Content

- Search input
- Categories
- Filters
- Results list
- Sorting options

### Filters

- Category
- Price
- Distance
- Condition
- Most recent
- Closest

---

## Onboarding

The onboarding should have 4 screens.

### Screen 1 — Value Proposition

Title:

```text
Todo lo que necesitas podría estar a unas cuadras.
```

Subtitle:

```text
Descubre productos cerca de ti, en tu barrio o zona.
```

### Screen 2 — Nearby Products

Title:

```text
Encuentra cosas cerca de ti.
```

Subtitle:

```text
Mira productos disponibles a pocos metros o minutos de distancia.
```

Visual direction:

- Map
- Product markers
- Distance labels

### Screen 3 — Interests

Title:

```text
Personaliza lo que ves.
```

Subtitle:

```text
Elige tus intereses para encontrar productos que realmente te importan.
```

Suggested interests:

- Tecnología
- Hogar
- Moda
- Bebés y niños
- Deportes
- Vehículos
- Videojuegos

### Screen 4 — Location Permission

Title:

```text
Activa tu ubicación.
```

Subtitle:

```text
Así podremos mostrarte primero lo que está cerca de ti.
```

Primary button:

```text
Activar ubicación
```

Secondary button:

```text
Omitir por ahora
```

---

## Product Detail Screen

### Goal

Ayudar al usuario a evaluar si el producto le conviene y si vale la pena contactarse con el vendedor.

### Content

- Product images
- Product title
- Price
- Distance
- Estimated travel time
- Product condition
- Description
- Seller information
- Seller rating
- Contact button

### Key Elements

Distance should be visually important.

Examples:

```text
📍 A 800m
🚶 8 minutos caminando
```

### Primary CTA

```text
Contactar vendedor
```

### Secondary CTA

```text
Guardar
```

---

## Publish Product Flow

### Goal

Permitir publicar un producto de forma rápida y simple.

### Steps

1. Upload photos
2. Add title
3. Add price
4. Select category
5. Select condition: `Nuevo` or `Usado`
6. Add location
7. Optional: mark as promotion
8. Publish

### Future AI Assistance

In future versions, AI can help by:

- Detecting product from image
- Suggesting category
- Suggesting title
- Suggesting description
- Suggesting price range

---

## Saved Screen

### Goal

Permitir que el usuario vuelva fácilmente a productos que le interesaron.

### Content

- Saved products
- Categories
- Distance
- Price
- Availability

---

## Profile Screen

### Goal

Gestionar cuenta, publicaciones y reputación.

### Content

- Name
- Profile photo
- Rating
- Time on platform
- My listings
- Saved products
- Settings
- Help

---

## Categories

Initial categories:

- Tecnología
- Hogar
- Moda
- Deportes
- Bebés y niños
- Vehículos
- Videojuegos

---

## Distance System

Distance is a core product element.

Always show distance when possible.

Formats:

```text
300m
800m
1.2 km
5 min caminando
```

Priority:

1. Distance in meters/kilometers
2. Estimated walking time
3. Barrio or zone

---

## Visual Design

### Brand Personality

- Close
- Modern
- Trustworthy
- Human
- Simple

### Color Palette

| Role | Name | HEX |
|---|---|---|
| Primary | Azul AlLado | `#2563FF` |
| Secondary | Azul Profundo | `#0B132B` |
| Tertiary | Verde Menta | `#22C55E` |
| Accent | Naranja AlLado | `#FF7A00` |
| Purple Accent | Morado | `#8B5CF6` |
| Light Gray | Gris Claro | `#F3F4F6` |
| Dark Gray | Gris Oscuro | `#1F2937` |
| White | Blanco | `#FFFFFF` |

### Typography

Primary font:

```text
Manrope
```

Secondary font:

```text
Inter
```

### Iconography

Style:

- Rounded
- Minimal
- Clear
- Friendly

Icon types:

- Location
- Search
- Home
- Favorite
- Filter
- Category
- Publish
- Profile

---

## UI Components

### Product Card

Must include:

- Image
- Product name
- Price
- Distance
- Favorite icon

### Marker

Must include:

- Price
- Category color

### Filter Chip

Must be:

- Rounded
- Easy to tap
- Clear label

Examples:

```text
< 500m
< 1km
Categoría
Precio
Nuevo
Usado
```

### Bottom Navigation

Suggested tabs:

- Home
- Explore
- Publish
- Saved
- Profile

---

## UX Writing Guidelines

### Tone

AlLado should sound:

- Natural
- Close
- Clear
- Friendly
- Human

### Avoid

- Technical language
- Cold system messages
- Marketplace jargon
- Overly formal text

### Examples

Good:

```text
Encontramos opciones cerca de ti.
```

Good:

```text
Esta bicicleta está a 800m.
```

Good:

```text
Quizás esto estaba más cerca de lo que imaginabas.
```

Avoid:

```text
Resultados geolocalizados encontrados.
```

Avoid:

```text
Se detectaron coincidencias según radio de búsqueda.
```

---

## Stitch Prompt Notes

When generating screens in Stitch, use these instructions:

```text
AlLado is not a traditional marketplace.
The Home screen should be centered on a full-screen map.
Do not show a phone mockup inside the phone screen.
Use Airbnb-style price markers.
Show a horizontal product carousel below the map.
Distance must be visible.
The experience should feel like discovering what is near me.
```

---

## Design Rule

If a design decision does not help users discover something near them, it probably does not belong in AlLado.
