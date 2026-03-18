import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

// Inject token on every request
api.interceptors.request.use((config) => {
    const stored = localStorage.getItem('lms-auth');
    if (stored) {
        try {
            const { state } = JSON.parse(stored);
            if (state?.token) config.headers.Authorization = `Bearer ${state.token}`;
        } catch (e) { }
    }
    return config;
});

export default api;
