/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect } from 'react';
import { MapPin, ArrowRight, Heart } from 'lucide-react';
import { Product } from '../../types';

interface MapProductCarouselProps {
  products: Product[];
  activeIndex: number;
  onIndexChange: (index: number) => void;
  onSelectProduct: (product: Product) => void;
  savedIds: string[];
  onToggleSave: (id: string, e: React.MouseEvent) => void;
}

export default function MapProductCarousel({
  products,
  activeIndex,
  onIndexChange,
  onSelectProduct,
  savedIds,
  onToggleSave,
}: MapProductCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isScrollingRef = useRef(false);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container || isScrollingRef.current) return;

    const card = container.children[activeIndex] as HTMLElement | undefined;
    if (card) {
      container.scrollTo({ left: card.offsetLeft - 16, behavior: 'smooth' });
    }
  }, [activeIndex]);

  if (products.length === 0) return null;

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;

    const containerCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Infinity;

    Array.from(container.children).forEach((child, i) => {
      const el = child as HTMLElement;
      const cardCenter = el.offsetLeft + el.offsetWidth / 2;
      const distance = Math.abs(containerCenter - cardCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = i;
      }
    });

    if (closestIndex !== activeIndex) {
      isScrollingRef.current = true;
      onIndexChange(closestIndex);
      setTimeout(() => {
        isScrollingRef.current = false;
      }, 100);
    }
  };

  return (
    <div className="absolute bottom-[72px] left-0 right-0 z-40 pointer-events-none">
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex gap-3 overflow-x-auto snap-x snap-mandatory hide-scrollbar px-4 pb-1 pointer-events-auto"
      >
        {products.map((product, index) => {
          const isLiked = savedIds.includes(product.id);
          const isActive = index === activeIndex;

          return (
            <div
              key={product.id}
              className={`snap-center shrink-0 w-[calc(100%-2rem)] max-w-none bg-white rounded-3xl shadow-[0_12px_30px_rgba(0,0,0,0.12)] border p-3.5 flex flex-col gap-3 transition-all duration-200 ${
                isActive ? 'border-slate-200/50 opacity-100 scale-100' : 'border-transparent opacity-85 scale-[0.97]'
              }`}
            >
              <div className="flex gap-3 items-center">
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-100 shrink-0 relative border border-slate-100">
                  <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
                  <span className="absolute top-1.5 left-1.5 bg-black/65 text-white font-black text-[8px] tracking-wide uppercase px-2 py-0.5 rounded">
                    {product.category}
                  </span>
                </div>

                <div className="flex-1 overflow-hidden min-w-0 flex flex-col justify-center">
                  <div className="flex justify-between items-start gap-1">
                    <h3 className="font-extrabold text-[13px] text-slate-900 truncate leading-snug">
                      {product.title}
                    </h3>
                    <button
                      type="button"
                      onClick={(e) => onToggleSave(product.id, e)}
                      className="shrink-0 w-7 h-7 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center hover:scale-105 transition-transform"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${isLiked ? 'fill-red-500 text-red-500' : 'text-slate-400'}`}
                      />
                    </button>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm font-black text-emerald-600">
                      {product.currency} {product.price.toLocaleString()}
                    </span>
                    <span className="bg-orange-50 text-orange-700 border border-orange-200/40 text-[9px] px-1.5 py-0.5 rounded font-black uppercase tracking-wide">
                      {product.condition}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold mt-1.5">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span>{product.distance}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all active:scale-95 flex items-center justify-center gap-1.5"
              >
                <span>Ver detalle</span>
                <ArrowRight className="w-3.5 h-3.5 text-white" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
