"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem, Product } from "@/types";

type CartState = {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (
    product: Product,
    options?: { quantity?: number; color?: string; size?: string }
  ) => void;
  removeItem: (productId: string, color?: string, size?: string) => void;
  updateQuantity: (
    productId: string,
    quantity: number,
    color?: string,
    size?: string
  ) => void;
  clear: () => void;
  subtotal: () => number;
  itemCount: () => number;
};

const keyOf = (id: string, color?: string, size?: string) =>
  `${id}__${color ?? ""}__${size ?? ""}`;

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),
      addItem: (product, options) => {
        const quantity = options?.quantity ?? 1;
        const color = options?.color ?? product.colors[0]?.name;
        const size = options?.size ?? product.sizes?.[0];

        set((state) => {
          const existing = state.items.find(
            (i) => keyOf(i.productId, i.color, i.size) === keyOf(product.id, color, size)
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                keyOf(i.productId, i.color, i.size) === keyOf(product.id, color, size)
                  ? { ...i, quantity: i.quantity + quantity }
                  : i
              ),
              isOpen: true,
            };
          }
          return {
            items: [
              ...state.items,
              {
                productId: product.id,
                slug: product.slug,
                name: product.name,
                image: product.images[0],
                price: product.price,
                quantity,
                color,
                size,
              },
            ],
            isOpen: true,
          };
        });
      },
      removeItem: (productId, color, size) =>
        set((state) => ({
          items: state.items.filter(
            (i) => keyOf(i.productId, i.color, i.size) !== keyOf(productId, color, size)
          ),
        })),
      updateQuantity: (productId, quantity, color, size) =>
        set((state) => ({
          items: state.items
            .map((i) =>
              keyOf(i.productId, i.color, i.size) === keyOf(productId, color, size)
                ? { ...i, quantity: Math.max(1, quantity) }
                : i
            )
            .filter((i) => i.quantity > 0),
        })),
      clear: () => set({ items: [] }),
      subtotal: () =>
        get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      itemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    {
      name: "lumiere-cart",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
