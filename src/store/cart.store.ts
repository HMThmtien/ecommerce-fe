import { create } from 'zustand';
import type { CartItemDto } from '../types';

interface CartState {
  items: CartItemDto[];
  itemCount: number;
  setItems: (items: CartItemDto[]) => void;
  addItem: (item: CartItemDto) => void;
  updateItem: (id: number, quantity: number) => void;
  removeItem: (id: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  itemCount: 0,
  setItems: (items) =>
    set({
      items,
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    }),
  addItem: (item) =>
    set((state) => {
      const existing = state.items.find((i) => i.productId === item.productId);
      if (existing) {
        const updated = state.items.map((i) =>
          i.productId === item.productId
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
        return {
          items: updated,
          itemCount: updated.reduce((sum, i) => sum + i.quantity, 0),
        };
      }
      const newItems = [...state.items, item];
      return {
        items: newItems,
        itemCount: newItems.reduce((sum, i) => sum + i.quantity, 0),
      };
    }),
  updateItem: (id, quantity) =>
    set((state) => {
      const updated = state.items.map((item) =>
        item.id === id ? { ...item, quantity } : item
      );
      return {
        items: updated,
        itemCount: updated.reduce((sum, item) => sum + item.quantity, 0),
      };
    }),
  removeItem: (id) =>
    set((state) => {
      const filtered = state.items.filter((item) => item.id !== id);
      return {
        items: filtered,
        itemCount: filtered.reduce((sum, item) => sum + item.quantity, 0),
      };
    }),
  clearCart: () => set({ items: [], itemCount: 0 }),
}));

