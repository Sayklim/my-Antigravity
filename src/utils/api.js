const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };
};

export const api = {
    getAll: async (endpoint) => {
        const res = await fetch(`${BASE_URL}${endpoint}`, { headers: getHeaders() });
        if (!res.ok) {
            const error = await res.json().catch(() => ({}));
            throw new Error(error.error || res.statusText);
        }
        return res.json();
    },
    get: async (endpoint) => { // Alias for consistency if needed, or for specific ID
        const res = await fetch(`${BASE_URL}${endpoint}`, { headers: getHeaders() });
        if (!res.ok) {
            const error = await res.json().catch(() => ({}));
            throw new Error(error.error || res.statusText);
        }
        return res.json();
    },
    post: async (endpoint, body) => {
        const res = await fetch(`${BASE_URL}${endpoint}`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(body)
        });
        if (!res.ok) {
            const error = await res.json().catch(() => ({}));
            throw new Error(error.error || res.statusText);
        }
        return res.json();
    },
    put: async (endpoint, body) => {
        const res = await fetch(`${BASE_URL}${endpoint}`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(body)
        });
        if (!res.ok) {
            const error = await res.json().catch(() => ({}));
            throw new Error(error.error || res.statusText);
        }
        return res.json();
    },
    delete: async (endpoint) => {
        const res = await fetch(`${BASE_URL}${endpoint}`, {
            method: 'DELETE',
            headers: getHeaders()
        });
        if (!res.ok) {
            const error = await res.json().catch(() => ({}));
            throw new Error(error.error || res.statusText);
        }
        return res.json();
    }
};
