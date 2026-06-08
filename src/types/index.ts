/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Seller {
  id: string;
  name: string;
  avatar: string;
  verified: boolean;
  rating: number;
  levelGold: boolean;
}

export interface MapPinPosition {
  top: string;
  left: string;
}

export interface Product {
  id: string;
  title: string;
  price: number;
  currency: string; // 'Bs.' or '€' or '$'
  description?: string;
  category: string;
  condition: 'nuevo' | 'como nuevo' | 'usado' | 'bueno';
  image: string;
  distance: string; // e.g., "A 150m" or "A 800m de ti"
  distanceWalk?: string; // e.g., "3 min caminando" or "1 min caminando"
  distanceCar?: string; // e.g., "8 min en auto"
  locationName?: string;
  seller: Seller;
  latOffset?: number; // visual mapping offsets
  lngOffset?: number;
  mapPosition?: MapPinPosition;
  likes?: number;
  highlighted?: boolean;
}

export interface Message {
  sender: 'user' | 'seller';
  text: string;
  timestamp: string;
}

export interface ChatSession {
  productId: string;
  sellerName: string;
  messages: Message[];
}
