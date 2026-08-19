import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface OrderRecord {
  id: string;
  phone: string;
  totalAmount: string;
  createdAt: string;
}

interface OrderHistoryState {
  orders: OrderRecord[];
  addOrder: (order: OrderRecord) => void;
}

export const useOrderHistoryStore = create<OrderHistoryState>()(
  persist(
    (set, get) => ({
      orders: [],
      addOrder: (order) => {
        set({ orders: [order, ...get().orders] });
      },
    }),
    { name: 'order-history-storage' }
  )
);