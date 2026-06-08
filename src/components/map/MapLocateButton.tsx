/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Navigation } from 'lucide-react';

interface MapLocateButtonProps {
  onClick: () => void;
}

export default function MapLocateButton({ onClick }: MapLocateButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="absolute right-4 bottom-[230px] z-30 bg-white hover:bg-slate-50 border border-slate-200 text-blue-600 p-3 rounded-full shadow-lg transition-all active:scale-90"
      title="Centrar ubicación"
    >
      <Navigation className="w-4 h-4 fill-blue-500 text-blue-600 rotate-45" />
    </button>
  );
}
