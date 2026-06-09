/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef, useImperativeHandle, forwardRef } from 'react';
import { GoogleMap, useLoadScript, OverlayView } from '@react-google-maps/api';
import { Product } from '../../types';
import { formatPriceLabel, getMarkerColor } from '../../lib/mapUtils';

const GOOGLE_MAPS_API_KEY = 'AIzaSyCFMsnJduOmbdU6SxulEcfaxASEsMlyRCo';
const LA_PAZ_CENTER = { lat: -16.5000, lng: -68.1500 };
const DEFAULT_ZOOM = 15;

const MAP_OPTIONS: google.maps.MapOptions = {
  disableDefaultUI: true,
  zoomControl: false,
  mapTypeControl: false,
  streetViewControl: false,
  fullscreenControl: false,
  clickableIcons: false,
  styles: [
    { featureType: 'poi', elementType: 'labels', stylers: [{ visibility: 'off' }] },
  ],
};

export interface GoogleMapViewHandle {
  locateUser: () => void;
  zoomIn: () => void;
  zoomOut: () => void;
}

interface GoogleMapViewProps {
  products: Product[];
  activeIndex: number;
  onMarkerClick: (index: number) => void;
}

const GoogleMapView = forwardRef<GoogleMapViewHandle, GoogleMapViewProps>(
  ({ products, activeIndex, onMarkerClick }, ref) => {
    const { isLoaded, loadError } = useLoadScript({
      googleMapsApiKey: GOOGLE_MAPS_API_KEY,
    });

    const [userLocation, setUserLocation] = useState<google.maps.LatLngLiteral | null>(null);
    const [center, setCenter] = useState<google.maps.LatLngLiteral>(LA_PAZ_CENTER);
    const mapRef = useRef<google.maps.Map | null>(null);
    const isFirstRender = useRef(true);

    useEffect(() => {
      if (isFirstRender.current) {
        isFirstRender.current = false;
        return;
      }
      const product = products[activeIndex];
      if (!product || product.lat == null || product.lng == null || !mapRef.current) return;

      const effectiveCenter = userLocation ?? LA_PAZ_CENTER;
      const adjustedLat = effectiveCenter.lat + (product.lat - LA_PAZ_CENTER.lat);
      const adjustedLng = effectiveCenter.lng + (product.lng - LA_PAZ_CENTER.lng);

      mapRef.current.panTo({ lat: adjustedLat, lng: adjustedLng });
    }, [activeIndex]); // eslint-disable-line react-hooks/exhaustive-deps

    useEffect(() => {
      if (!navigator.geolocation) return;
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          setUserLocation(loc);
          setCenter(loc);
        },
        () => {
          setCenter(LA_PAZ_CENTER);
        }
      );
    }, []);

    useImperativeHandle(ref, () => ({
      locateUser: () => {
        const target = userLocation ?? LA_PAZ_CENTER;
        mapRef.current?.panTo(target);
        mapRef.current?.setZoom(DEFAULT_ZOOM);
      },
      zoomIn: () => {
        const z = mapRef.current?.getZoom() ?? DEFAULT_ZOOM;
        mapRef.current?.setZoom(Math.min(z + 1, 20));
      },
      zoomOut: () => {
        const z = mapRef.current?.getZoom() ?? DEFAULT_ZOOM;
        mapRef.current?.setZoom(Math.max(z - 1, 8));
      },
    }));

    const handleLoad = useCallback((map: google.maps.Map) => {
      mapRef.current = map;
    }, []);

    if (loadError) {
      return (
        <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-500 text-sm">
          Error al cargar el mapa
        </div>
      );
    }

    if (!isLoaded) {
      return <div className="w-full h-full bg-slate-200 animate-pulse" />;
    }

    return (
      <GoogleMap
        mapContainerStyle={{ width: '100%', height: '100%' }}
        center={center}
        zoom={DEFAULT_ZOOM}
        options={MAP_OPTIONS}
        onLoad={handleLoad}
      >
        {userLocation && (
          <OverlayView
            position={userLocation}
            mapPaneName={OverlayView.FLOAT_PANE}
          >
            <div style={{ transform: 'translate(-50%, -50%)', width: 48, height: 48, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ position: 'absolute', inset: 0 }} className="rounded-full bg-blue-500/20 border border-blue-400/35 animate-ping" />
              <div className="w-4 h-4 bg-blue-600 border-2 border-white rounded-full shadow-lg" style={{ position: 'relative', zIndex: 1 }} />
            </div>
          </OverlayView>
        )}

        {products.map((product: Product, index: number) => {
          if (product.lat == null || product.lng == null) return null;
          const isSelected = index === activeIndex;
          const colors = getMarkerColor(product.category);

          const effectiveCenter = userLocation ?? LA_PAZ_CENTER;
          const adjustedLat = effectiveCenter.lat + (product.lat - LA_PAZ_CENTER.lat);
          const adjustedLng = effectiveCenter.lng + (product.lng - LA_PAZ_CENTER.lng);

          return (
            <React.Fragment key={product.id}>
            <OverlayView
              position={{ lat: adjustedLat, lng: adjustedLng }}
              mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
            >
              <button
                type="button"
                onClick={() => onMarkerClick(index)}
                style={{ transform: 'translate(-50%, -100%)' }}
                className={`flex flex-col items-center transition-all duration-300 ${
                  isSelected ? 'scale-115' : 'hover:scale-105'
                }`}
              >
                <div
                  className={`px-3.5 py-1.5 rounded-full shadow-lg font-bold text-[11px] tracking-tight transition-all flex items-center gap-1 border whitespace-nowrap ${
                    isSelected
                      ? `${colors.bg} text-white border-white ring-4 ${colors.ring}`
                      : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span>{formatPriceLabel(product)}</span>
                  {isSelected && (
                    <div className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                  )}
                </div>
                <div
                  className={`w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent -mt-[1px] ${
                    isSelected ? colors.pointer : 'border-t-white/85'
                  }`}
                />
              </button>
            </OverlayView>
            </React.Fragment>
          );
        })}
      </GoogleMap>
    );
  }
);

GoogleMapView.displayName = 'GoogleMapView';

export default GoogleMapView;
