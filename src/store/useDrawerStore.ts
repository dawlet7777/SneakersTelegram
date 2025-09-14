import { create } from "zustand";

export interface Sneaker {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface DrawerState {
  drawer: Sneaker[];
  totalPrice: number;
  addToDrawer: (item: Sneaker) => void;
  clearDrawer: () => void;
  removeFromDrawer: (id: number) => void;
}

export const useDrawerStore = create<DrawerState>((set) => ({
  drawer: [],
  totalPrice: 0,

  addToDrawer: (item) => {
    const price = Number(item.price); // защита от строки
    set((state) => ({
      drawer: [...state.drawer, { ...item, price }],
      totalPrice: state.totalPrice + price,
    }));
  },

  clearDrawer:()=>
    set({
      drawer:[],
      totalPrice:0
    }),
  removeFromDrawer: (id) =>
    set((state) => {
      const itemToRemove = state.drawer.find((item) => item.id === id);
      return {
        drawer: state.drawer.filter((item) => item.id !== id),
        totalPrice: itemToRemove
          ? state.totalPrice - Number(itemToRemove.price)
          : state.totalPrice,
      };
    }),
}));