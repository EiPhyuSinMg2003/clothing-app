import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

import type { CartType } from "@/types";

type Actions = {
  addToCart: (product: CartType) => void;
  updateCart: (productId: number, itemId: number, quantity: number) => void;
  removeFromCart: (productId: number, itemId: number) => void;
  getTotalItems: () => number;
  clearCart: () => void;
  getTotalPrice: () => number;
};

type State = {
  carts: CartType[];
};

const initialState: State = {
  carts: [],
};

const useCartStore = create<State & Actions>()(
  immer((set, get) => ({
    ...initialState,

    addToCart: (product) => {
      set((state) => {
        const existingCartIndex = state.carts.findIndex(
          (cart) => cart.id === product.id,
        );

        if (existingCartIndex > -1) {
          // Cart exists, update items
          product.items.forEach((item) => {
            const existingItemIndex = state.carts[
              existingCartIndex
            ].items.findIndex(
              (existingItem) =>
                existingItem.color === item.color &&
                existingItem.size === item.size,
            );

            if (existingItemIndex > -1) {
              state.carts[existingCartIndex].items[
                existingItemIndex
              ].quantity += item.quantity;
            } else {
              state.carts[existingCartIndex].items.push(item);
            }
          });
        } else {
          state.carts.push(product);
        }
      });
    },

    updateCart: (productId, itemId, quantity) => {
      set((state) => {
        const existingCartIndex = state.carts.findIndex(
          (cart) => cart.id === productId,
        );
        if (existingCartIndex < 0) return;

        const existingItemIndex = state.carts[
          existingCartIndex
        ].items.findIndex((item) => item.id === itemId);
        if (existingItemIndex < 0) return;

        state.carts[existingCartIndex].items[existingItemIndex].quantity =
          quantity;

        // Remove item if quantity <= 0
        if (quantity <= 0) {
          state.carts[existingCartIndex].items.splice(existingItemIndex, 1);
        }

        // Remove cart if empty
        if (state.carts[existingCartIndex].items.length === 0) {
          state.carts.splice(existingCartIndex, 1);
        }
      });
    },

    clearCart: () => set({ carts: [] }),

    getTotalItems: () => {
      const { carts } = get();
      return carts.reduce(
        (total, cart) =>
          total + cart.items.reduce((sum, item) => sum + item.quantity, 0),
        0,
      );
    },

    getTotalPrice: () => {
      const { carts } = get();
      return carts.reduce((total, cart) => {
        return (
          total +
          cart.items.reduce((itemTotal, item) => {
            return itemTotal + item.quantity * cart.price;
          }, 0)
        );
      }, 0);
    },
    removeFromCart: (productId, itemId) => {
      set((state) => {
        const existingCartIndex = state.carts.findIndex(
          (cart) => cart.id === productId,
        );
        if (existingCartIndex < 0) return;

        const existingItemIndex = state.carts[
          existingCartIndex
        ].items.findIndex((item) => item.id === itemId);

        if (existingItemIndex < 0) return;
        //remove the item from cart
        state.carts[existingCartIndex].items.splice(existingItemIndex, 1);

        // Remove cart if empty
        if (state.carts[existingCartIndex].items.length === 0) {
          state.carts.splice(existingCartIndex, 1);
        }
      });
    },
  })),
);

export default useCartStore;
