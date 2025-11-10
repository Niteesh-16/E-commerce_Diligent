import { create } from 'zustand';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { socket } from '../lib/socket';

const BASE_URL = 'http://localhost:3000';

export const useAuthStore = create((set, get) => ({
  user: null,
  token: typeof window !== 'undefined' ? localStorage.getItem('token') : null,
  loading: false,
  error: null,

  setToken: (token) => {
    set({ token });
    if (typeof window !== 'undefined') {
      if (token) localStorage.setItem('token', token);
      else localStorage.removeItem('token');
    }
  },

  register: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const res = await axios.post(`${BASE_URL}/api/auth/register`, { email, password });
      set({ user: res.data.user });
      get().setToken(res.data.token);
      socket.emit('auth', { userId: res.data.user.id });
      toast.success('Registered successfully');
      return true;
    } catch (e) {
      const msg = e?.response?.data?.message || 'Registration failed';
      set({ error: msg });
      toast.error(msg);
      return false;
    } finally {
      set({ loading: false });
    }
  },

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const res = await axios.post(`${BASE_URL}/api/auth/login`, { email, password });
      set({ user: res.data.user });
      get().setToken(res.data.token);
      socket.emit('auth', { userId: res.data.user.id });
      toast.success('Logged in');
      return true;
    } catch (e) {
      const msg = e?.response?.data?.message || 'Login failed';
      set({ error: msg });
      toast.error(msg);
      return false;
    } finally {
      set({ loading: false });
    }
  },

  fetchMe: async () => {
    const { token } = get();
    if (!token) return;
    try {
      const res = await axios.get(`${BASE_URL}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ user: res.data.user });
      socket.emit('auth', { userId: res.data.user.id });
    } catch (e) {
      get().logout();
    }
  },

  logout: () => {
    set({ user: null });
    get().setToken(null);
  },
}));
