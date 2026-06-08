/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Heart, 
  MapPin, 
  Sparkles, 
  ChevronRight,
  ShoppingBag,
  Info
} from 'lucide-react';
import { Product } from '../types';

interface SavedScreenProps {
  products: Product[];
  savedIds: string[];
  onToggleSave: (id: string, e: React.MouseEvent) => void;
  onSelectProduct: (product: Product) => void;
  onExploreClick: () => void;
}

export default function SavedScreen({
  products,
  savedIds,
  onToggleSave,
  onSelectProduct,
  onExploreClick
}: SavedScreenProps) {
  const savedItems = products.filter((p) => savedIds.includes(p.id));

  return (
    <div className="flex-1 flex flex-col bg-[#faf8ff] font-sans overflow-hidden h-full">
      
      {/* Title Header area matching Layout 8 */}
      <div className="p-4 bg-white border-b border-slate-100 shrink-0 select-none">
        <h1 className="text-xl font-black text-slate-900 leading-tight">
          Mis Favoritos
        </h1>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
          {savedItems.length} {savedItems.length === 1 ? 'artículo guardado' : 'artículos guardados'}
        </p>
      </div>

      {/* Main flow items or empty state */}
      <div className="flex-1 overflow-y-auto p-4 pb-16">
        {savedItems.length > 0 ? (
          <div className="grid grid-cols-1 gap-4" id="favorites-grid">
            {savedItems.map((p) => {
              return (
                <article
                  key={p.id}
                  onClick={() => onSelectProduct(p)}
                  className="bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-md border border-slate-200/60 relative cursor-pointer group transition-all"
                >
                  <div className="relative h-40 w-full bg-slate-100">
                    <img 
                      src={p.image} 
                      alt={p.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" 
                    />
                    
                    {/* Floating Heart Button */}
                    <div className="absolute top-3 right-3">
                      <button
                        onClick={(e) => onToggleSave(p.id, e)}
                        className="p-2 rounded-full bg-white/90 backdrop-blur-md text-red-500 hover:scale-110 active:scale-95 transition-all shadow-md"
                      >
                        <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500" />
                      </button>
                    </div>

                    {/* category badge */}
                    <span className="absolute top-3 left-3 bg-black/60 text-white font-extrabold text-[8px] tracking-widest uppercase px-2 py-0.5 rounded">
                      {p.category}
                    </span>
                  </div>

                  <div className="p-3">
                    <h3 className="font-extrabold text-[13px] text-slate-900 leading-tight truncate mb-1">
                      {p.title}
                    </h3>
                    
                    <div className="flex justify-between items-center mt-2.5">
                      <span className="text-sm font-black text-blue-600">
                        {p.currency} {p.price.toLocaleString()}
                      </span>
                      
                      {/* Distance pill tag */}
                      <div className="flex items-center gap-1 px-2.5 py-1 bg-slate-100 rounded-full border border-slate-200/30">
                        <MapPin className="w-3 h-3 text-blue-600" />
                        <span className="text-[9px] font-black text-slate-500">{p.distance.split(' ')[1] || '200m'}</span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center py-12 px-4 h-full" id="empty-state">
            <div className="w-48 h-48 mb-6 rounded-full bg-slate-100 border border-slate-200/55 flex items-center justify-center. relative">
              <div className="absolute inset-0 bg-blue-500/5 rounded-full animate-pulse"></div>
              <Heart className="w-20 h-20 text-slate-300 animate-bounce" />
            </div>
            
            <h2 className="text-base font-black text-slate-800 leading-tight mb-1.5">
              No tienes favoritos aún
            </h2>
            <p className="text-xs text-slate-400 max-w-[2400px] leading-relaxed mb-6">
              Explora y guarda tus artículos y productos locales preferidos para encontrarlos rápidamente aquí.
            </p>

            <button
              onClick={onExploreClick}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md active:scale-95 transition-all"
            >
              Explorar ahora
            </button>
          </div>
        )}
      </div>

    </div>
  );
}
