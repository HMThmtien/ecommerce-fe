import { create } from 'zustand';
import type { WishlistResponse } from '../types';

interface WishlistState {
  items: WishlistResponse[];
  productIds: Set<number>;
  setItems: (items: WishlistResponse[]) => void;
  addItem: (item: WishlistResponse) => void;
  removeItem: (productId: number) => void;
  clearWishlist: () => void;
  isInWishlist: (productId: number) => boolean;
}

export const useWishlistStore = create<WishlistState>((set, get) => ({
  items: [],
  productIds: new Set(),
  setItems: (items) =>
    set({
      items,
      productIds: new Set(items.map((item) => item.productId)),
    }),
  addItem: (item) =>
    set((state) => {
      if (state.productIds.has(item.productId)) {
        return state;
      }
      return {
        items: [...state.items, item],
        productIds: new Set([...state.productIds, item.productId]),
      };
    }),
  removeItem: (productId) =>
    set((state) => ({
      items: state.items.filter((item) => item.productId !== productId),
      productIds: new Set([...state.productIds].filter((id) => id !== productId)),
    })),
  clearWishlist: () => set({ items: [], productIds: new Set() }),
  isInWishlist: (productId) => get().productIds.has(productId),
}));

