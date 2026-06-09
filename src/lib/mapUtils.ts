/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from '../types';

export type MapFilterId = 'dist500' | 'dist1km' | 'nuevo' | 'usado' | null;

export const MAP_FILTER_CHIPS: { id: MapFilterId; label: string; actionable: boolean }[] = [
  { id: 'dist500', label: 'Menos de 500m', actionable: true },
  { id: 'dist1km', label: 'Menos de 1km', actionable: true },
  { id: null, label: 'Categorías', actionable: false },
  { id: null, label: 'Precio', actionable: false },
  { id: 'nuevo', label: 'Nuevo', actionable: true },
];

export function formatPriceLabel(product: Product): string {
  if (product.price >= 1000) {
    return `${product.currency} ${product.price.toLocaleString()}`;
  }
  return `${product.currency} ${product.price}`;
}

export function getMarkerColor(category: string): {
  bg: string;
  ring: string;
  pointer: string;
} {
  const normalized = category.toLowerCase();
  if (normalized === 'tech' || normalized === 'tecnología') {
    return { bg: 'bg-blue-600', ring: 'ring-blue-500/20', pointer: 'border-t-blue-600' };
  }
  if (normalized === 'hogar') {
    return { bg: 'bg-emerald-600', ring: 'ring-emerald-500/20', pointer: 'border-t-emerald-600' };
  }
  if (normalized === 'moda' || normalized === 'comida' || normalized === 'ofertas') {
    return { bg: 'bg-orange-600', ring: 'ring-orange-500/20', pointer: 'border-t-orange-600' };
  }
  if (normalized === 'bicis' || normalized === 'deportes') {
    return { bg: 'bg-purple-600', ring: 'ring-purple-500/20', pointer: 'border-t-purple-600' };
  }
  return { bg: 'bg-indigo-600', ring: 'ring-indigo-500/20', pointer: 'border-t-indigo-600' };
}

export function parseDistanceMeters(distance: string): number {
  const kmMatch = distance.match(/([\d.]+)\s*km/i);
  if (kmMatch) return Math.round(parseFloat(kmMatch[1]) * 1000);

  const mMatch = distance.match(/([\d.]+)\s*m(?:etros?)?/i);
  if (mMatch) return Math.round(parseFloat(mMatch[1]));

  return Infinity;
}

export function filterProductsByChip(
  products: Product[],
  activeFilter: MapFilterId
): Product[] {
  const withCoords = products.filter((p) => p.lat != null && p.lng != null);

  if (!activeFilter) return withCoords;

  if (activeFilter === 'dist500') {
    return withCoords.filter((p) => parseDistanceMeters(p.distance) <= 500);
  }
  if (activeFilter === 'dist1km') {
    return withCoords.filter((p) => parseDistanceMeters(p.distance) <= 1000);
  }
  if (activeFilter === 'nuevo') {
    return withCoords.filter((p) => p.condition === 'nuevo' || p.condition === 'como nuevo');
  }
  if (activeFilter === 'usado') {
    return withCoords.filter((p) => p.condition === 'usado' || p.condition === 'bueno');
  }

  return withCoords;
}
