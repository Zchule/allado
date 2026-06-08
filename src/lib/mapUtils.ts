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

export const MAP_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA7X3Jy3Ew4m-j_BgFDyRMPa27g-N4MbIBDGGQSTTDQOSeRhDTCl9db_8eQFnKfX6-F175XjJB-sIsrGWTP6jwkGAg6q8kLQRtYfoQK6h7A5qomtIyVDEc3gbL8kcLc7DxatPBIMA1k4lu3LJB0PQvMaiZoduGG4CzJE-J2DIS8bKO--jxRVdK9KT3t-i7BSpFXUP5lBbondnvKeWPV5cEsWFWM7ThEKUrmZI261ZiSF81YX2QGN9znnr6cfLSgqORCvt-Yoj-V078';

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
  const withPosition = products.filter((p) => p.mapPosition);

  if (!activeFilter) return withPosition;

  if (activeFilter === 'dist500') {
    return withPosition.filter((p) => parseDistanceMeters(p.distance) <= 500);
  }
  if (activeFilter === 'dist1km') {
    return withPosition.filter((p) => parseDistanceMeters(p.distance) <= 1000);
  }
  if (activeFilter === 'nuevo') {
    return withPosition.filter((p) => p.condition === 'nuevo' || p.condition === 'como nuevo');
  }
  if (activeFilter === 'usado') {
    return withPosition.filter((p) => p.condition === 'usado' || p.condition === 'bueno');
  }

  return withPosition;
}

export function getDefaultMapPosition(index: number): { top: string; left: string } {
  const top = 25 + (index * 11) % 55;
  const left = 20 + (index * 17) % 65;
  return { top: `${top}%`, left: `${left}%` };
}
