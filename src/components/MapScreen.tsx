/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Product } from '../types';
import {
  MAP_IMAGE_URL,
  MapFilterId,
  filterProductsByChip,
} from '../lib/mapUtils';
import MapSearchOverlay from './map/MapSearchOverlay';
import MapPriceMarker from './map/MapPriceMarker';
import MapProductCarousel from './map/MapProductCarousel';
import MapLocateButton from './map/MapLocateButton';

interface MapScreenProps {
  products: Product[];
  savedIds: string[];
  onToggleSave: (id: string, e: React.MouseEvent) => void;
  onSelectProduct: (product: Product) => void;
  activeBarrio: string;
  onChangeBarrio: () => void;
  onSearchChange: (query: string) => void;
  onSwitchTab: (tab: 'home' | 'explore' | 'publish' | 'saved' | 'profile') => void;
}

export default function MapScreen({
  products,
  savedIds,
  onToggleSave,
  onSelectProduct,
  activeBarrio,
  onChangeBarrio,
  onSearchChange,
  onSwitchTab,
}: MapScreenProps) {
  const [activeFilter, setActiveFilter] = useState<MapFilterId>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const visibleProducts = useMemo(
    () => filterProductsByChip(products, activeFilter),
    [products, activeFilter]
  );

  useEffect(() => {
    setCurrentIndex(0);
  }, [activeFilter]);

  useEffect(() => {
    if (currentIndex >= visibleProducts.length && visibleProducts.length > 0) {
      setCurrentIndex(visibleProducts.length - 1);
    }
  }, [visibleProducts.length, currentIndex]);

  const activeProduct = visibleProducts[currentIndex];

  const handlePinClick = (productId: string) => {
    const idx = visibleProducts.findIndex((p) => p.id === productId);
    if (idx !== -1) setCurrentIndex(idx);
  };

  const handleSearchSubmit = (query: string) => {
    onSearchChange(query);
    onSwitchTab('explore');
  };

  return (
    <div className="flex-1 flex flex-col font-sans relative bg-slate-100 overflow-hidden h-full">
      <MapSearchOverlay
        activeBarrio={activeBarrio}
        onChangeBarrio={onChangeBarrio}
        onProfileClick={() => onSwitchTab('profile')}
        onSearchSubmit={handleSearchSubmit}
        onExploreClick={() => onSwitchTab('explore')}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />

      <div className="absolute inset-0 w-full h-full overflow-hidden select-none z-10">
        <img
          alt="Visualizador de mapa AlLado"
          src={MAP_IMAGE_URL}
          className="w-full h-full object-cover scale-110 pointer-events-none"
        />
        <div className="absolute inset-0 bg-blue-900/5 pointer-events-none" />

        {visibleProducts.map((product) => (
          <React.Fragment key={product.id}>
            <MapPriceMarker
              product={product}
              isSelected={activeProduct?.id === product.id}
              onClick={() => handlePinClick(product.id)}
            />
          </React.Fragment>
        ))}

        <div className="absolute top-[45%] left-[35%] z-20 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none">
          <div className="absolute w-12 h-12 rounded-full bg-blue-500/20 border border-blue-400/35 animate-ping" />
          <div className="w-4.5 h-4.5 bg-blue-600 border-3 border-white rounded-full shadow-lg z-10" />
        </div>

        <MapLocateButton onClick={() => setCurrentIndex(0)} />
      </div>

      <MapProductCarousel
        products={visibleProducts}
        activeIndex={currentIndex}
        onIndexChange={setCurrentIndex}
        onSelectProduct={onSelectProduct}
        savedIds={savedIds}
        onToggleSave={onToggleSave}
      />
    </div>
  );
}
