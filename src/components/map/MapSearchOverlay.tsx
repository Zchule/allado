/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MapPin, Search, SlidersHorizontal, ChevronRight } from 'lucide-react';
import { MAP_FILTER_CHIPS, MapFilterId } from '../../lib/mapUtils';

const USER_AVATAR =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAKhCBkAi-TOBL1pc0RPc1KUJ0SbN5uuVPq3mQMwFRXH3Zh1YHYJQNBg_DlnSj0O9jMomtCbyIjH_RB1kSvtRBQMAcoyXXeKZjWfaT33-jea37xJTW9AdupcwFsehzAnsDE7ChtmvfMialJspVCZiXebEFQDwfpnnkzJWjwG6e64d3RjG5H2ftwvnvCdUz7RaX5TT8xxf2jGM3sAC0u55YRdlFFokXT2ZP3EV2q_R2w5Z3wSlfD30uWH6s7gd17Sh8goPQP5OCyVYk';

interface MapSearchOverlayProps {
  activeBarrio: string;
  onChangeBarrio: () => void;
  onProfileClick: () => void;
  onSearchSubmit: (query: string) => void;
  onExploreClick: () => void;
  activeFilter: MapFilterId;
  onFilterChange: (filter: MapFilterId) => void;
}

export default function MapSearchOverlay({
  activeBarrio,
  onChangeBarrio,
  onProfileClick,
  onSearchSubmit,
  onExploreClick,
  activeFilter,
  onFilterChange,
}: MapSearchOverlayProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearchSubmit(searchQuery.trim());
    }
  };

  return (
    <div className="absolute top-0 left-0 w-full z-30 pt-3 pb-6 px-4 bg-gradient-to-b from-white/95 via-white/80 to-transparent flex flex-col gap-2.5 pointer-events-none">
      <div className="flex justify-between items-center pointer-events-auto">
        <button
          type="button"
          onClick={onChangeBarrio}
          className="flex items-center gap-1.5 bg-white/90 backdrop-blur border border-slate-200/50 px-3.5 py-1.5 rounded-full shadow-sm"
        >
          <MapPin className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
          <span className="text-xs font-black text-slate-800">{activeBarrio}</span>
          <ChevronRight className="w-3 h-3 text-slate-400 rotate-90 ml-0.5" />
        </button>
        <button
          type="button"
          onClick={onProfileClick}
          className="w-8.5 h-8.5 rounded-full border-2 border-white bg-slate-200 overflow-hidden shadow-sm hover:scale-105 transition-transform"
        >
          <img alt="Usuario" src={USER_AVATAR} className="w-full h-full object-cover" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="relative w-full shadow-sm rounded-full bg-white border border-slate-200 overflow-hidden pointer-events-auto">
        <Search className="w-4 h-4 text-slate-400 absolute left-4.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Buscar cerca de ti..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-11 pr-12 py-3.5 bg-transparent text-xs text-slate-800 placeholder:text-slate-400 outline-none"
        />
        <button
          type="button"
          onClick={onExploreClick}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-blue-600 p-1.5 bg-blue-50/50 hover:bg-blue-100 rounded-full transition-colors"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
        </button>
      </form>

      <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar pointer-events-auto">
        {MAP_FILTER_CHIPS.map((chip, i) => {
          const isSelected = chip.actionable && activeFilter === chip.id;
          return (
            <button
              key={`${chip.label}-${i}`}
              type="button"
              onClick={() => {
                if (!chip.actionable) {
                  onExploreClick();
                  return;
                }
                onFilterChange(isSelected ? null : chip.id);
              }}
              className={`shrink-0 px-3.5 py-1.5 rounded-full border text-[10px] font-bold transition-all duration-200 ${
                isSelected
                  ? 'border-blue-600 bg-blue-600 text-white shadow-sm shadow-blue-500/15'
                  : 'border-slate-200/80 bg-white/95 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {chip.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
