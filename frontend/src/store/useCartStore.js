import { create } from 'zustand';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { socket } from '../lib/socket';
import { useAuthStore } from './useAuthStore';

const BASE_URL = 'http://localhost:3000';

export const useCartStore = create((set, get) => ({
  items: [],
  count: 0,
  loading: false,
  error: null,
  initialized: false,

  initRealtime: () => {
    if (get().initialized) return;
    socket.on('cart:updated', () => {
      get().fetchCart();
    });
    set({ initialized: true });
  },

  fetchCart: async () => {
    const token = useAuthStore.getState().token;
    if (!token) return set({ items: [], count: 0 });
    try {
      const res = await axios.get(`${BASE_URL}/api/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ items: res.data.items, count: res.data.count, error: null });
    } catch (e) {
      const msg = e?.response?.data?.message || 'Failed to fetch cart';
      set({ error: msg });
    }
  },

  addToCart: async (productId, qty = 1) => {
    const token = useAuthStore.getState().token;
    if (!token) {
      toast.error('Please login to add items to cart');
      return false;
    }
    try {
      await axios.post(`${BASE_URL}/api/cart`, { productId, qty }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      // Optimistic: trigger fetch; server will also emit socket event
      get().fetchCart();
      toast.success('Added to cart');
      return true;
    } catch (e) {
      const msg = e?.response?.data?.message || 'Failed to add to cart';
      toast.error(msg);
      return false;
    }
  },

  removeFromCart: async (productId) => {
    const token = useAuthStore.getState().token;
    if (!token) return false;
    try {
      await axios.delete(`${BASE_URL}/api/cart/${productId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      get().fetchCart();
      toast.success('Removed from cart');
      return true;
    } catch (e) {
      const msg = e?.response?.data?.message || 'Failed to remove from cart';
      toast.error(msg);
      return false;
    }
  },
}));
