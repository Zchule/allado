/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Product } from '../../types';
import { formatPriceLabel, getMarkerColor } from '../../lib/mapUtils';

interface MapPriceMarkerProps {
  product: Product;
  isSelected: boolean;
  onClick: () => void;
}

export default function MapPriceMarker({ product, isSelected, onClick }: MapPriceMarkerProps) {
  const colors = getMarkerColor(product.category);
  const position = product.mapPosition!;

  return (
    <button
      type="button"
      onClick={onClick}
      style={{ top: position.top, left: position.left }}
      className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center transition-all duration-300 ${
        isSelected ? 'scale-115' : 'hover:scale-105'
      }`}
    >
      <div
        className={`px-3.5 py-1.5 rounded-full shadow-lg font-bold text-[11px] tracking-tight transition-all flex items-center gap-1 border ${
          isSelected
            ? `${colors.bg} text-white border-white ring-4 ${colors.ring}`
            : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
        }`}
      >
        <span>{formatPriceLabel(product)}</span>
        {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />}
      </div>
      <div
        className={`w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent -mt-[1px] ${
          isSelected ? colors.pointer : 'border-t-white/85'
        }`}
      />
    </button>
  );
}
