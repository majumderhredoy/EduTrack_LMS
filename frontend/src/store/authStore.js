import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import axios from 'axios';

const API = '/api/auth';

export const useAuthStore = create(
    persist(
        (set, get) => ({
            user: null,
            token: null,
            loading: false,
            error: null,

            setUser: (user, token) => set({ user, token, error: null }),
            clearError: () => set({ error: null }),

            register: async (data) => {
                set({ loading: true, error: null });
                try {
                    const res = await axios.post(`${API}/register`, data);
                    const { token, ...user } = res.data;
                    set({ user, token, loading: false });
                    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                    return { success: true };
                } catch (err) {
                    const msg = err.response?.data?.message || 'Registration failed';
                    set({ error: msg, loading: false });
                    return { success: false, message: msg };
                }
            },

            login: async (data) => {
                set({ loading: true, error: null });
                try {
                    const res = await axios.post(`${API}/login`, data);
                    const { token, ...user } = res.data;
                    set({ user, token, loading: false });
                    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                    return { success: true, role: user.role };
                } catch (err) {
                    const msg = err.response?.data?.message || 'Login failed';
                    set({ error: msg, loading: false });
                    return { success: false, message: msg };
                }
            },

            logout: () => {
                set({ user: null, token: null });
                delete axios.defaults.headers.common['Authorization'];
            },

            updateProfile: async (data) => {
                set({ loading: true });
                try {
                    const res = await axios.put(`${API}/profile`, data);
                    const { token, ...user } = res.data;
                    set({ user, token, loading: false });
                    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                    return { success: true };
                } catch (err) {
                    set({ loading: false });
                    return { success: false };
                }
            },

            initAxios: () => {
                const token = get().token;
                if (token) {
                    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                }
            },
        }),
        {
            name: 'lms-auth',
            partialize: (state) => ({ user: state.user, token: state.token })
        }
    )
);
