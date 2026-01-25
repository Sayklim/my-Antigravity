const BASE_URL = import.meta.env.DEV ? 'http://localhost:5000/api' : '/api';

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
        const isFormData = body instanceof FormData;
        const headers = { ...getHeaders() };
        if (isFormData) delete headers['Content-Type'];

        const res = await fetch(`${BASE_URL}${endpoint}`, {
            method: 'POST',
            headers: headers,
            body: isFormData ? body : JSON.stringify(body)
        });
        if (!res.ok) {
            const error = await res.json().catch(() => ({}));
            throw new Error(error.error || res.statusText);
        }
        return res.json();
    },
    put: async (endpoint, body) => {
        const isFormData = body instanceof FormData;
        const headers = { ...getHeaders() };
        if (isFormData) delete headers['Content-Type'];

        const res = await fetch(`${BASE_URL}${endpoint}`, {
            method: 'PUT',
            headers: headers,
            body: isFormData ? body : JSON.stringify(body)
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
    },
    // Global helper to get image URLs through the proxy
    getImageUrl: (path) => {
        if (!path) return null;
        if (path.startsWith('http') || path.startsWith('data:')) return path;
        // Strip leading slash if present to avoid double slashes
        const filename = path.replace(/^\//, '').replace(/^uploads\//, '');
        return `${BASE_URL}/media/${filename}`;
    }
};
