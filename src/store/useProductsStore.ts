import { create } from "zustand";
import type { Product } from "../types/product.ts";

interface ProductsState {
  products: Product[];
  filter: "all" | "favorites";
  loading: boolean;

  fetchProducts: () => Promise<void>;
  toggleLike: (id: number) => void;
  deleteProduct: (id: number) => void;
  addProduct: (product: Product) => void;
  setFilter: (filter: "all" | "favorites") => void;
}

export const useProductsStore = create<ProductsState>((set, get) => ({
  products: [],
  filter: "all",
  loading: false,

  fetchProducts: async () => {
    set({ loading: true });
    const res = await fetch("https://fakestoreapi.com/products");
    const data = await res.json();

    set({
      products: data.map((p: any) => ({
        ...p,
        isLiked: false,
      })),
      loading: false,
    });
  },

  toggleLike: (id) =>
    set({
      products: get().products.map((p) =>
        p.id === id ? { ...p, isLiked: !p.isLiked } : p
      ),
    }),

  deleteProduct: (id) =>
    set({
      products: get().products.filter((p) => p.id !== id),
    }),

  addProduct: (product) =>
    set({
      products: [product, ...get().products],
    }),

  setFilter: (filter) => set({ filter }),
}));
