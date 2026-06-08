/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Product } from '../types';
import { MapFilterId, filterProductsByChip } from '../lib/mapUtils';
import MapSearchOverlay from './map/MapSearchOverlay';
import MapProductCarousel from './map/MapProductCarousel';
import MapLocateButton from './map/MapLocateButton';
import GoogleMapView, { GoogleMapViewHandle } from './map/GoogleMapView';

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
  const mapRef = useRef<GoogleMapViewHandle>(null);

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

  const handlePinClick = (index: number) => {
    setCurrentIndex(index);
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

      <div className="absolute inset-0 w-full h-full z-10">
        <GoogleMapView
          ref={mapRef}
          products={visibleProducts}
          activeIndex={currentIndex}
          onMarkerClick={handlePinClick}
        />

        <MapLocateButton onClick={() => mapRef.current?.locateUser()} />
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
