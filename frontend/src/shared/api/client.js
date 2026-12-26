export async function apiRequest(path, options = {}) {
    const headers = {
        ...options(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
        ...options.headers,
    };

    const res = await fetch(`/api${path}`, {
        ...options,
        credentials: 'include',
        headers,
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
        const error = new Error(data.error || 'API request failed');
        error.status = res.status;
        error.data = data;
        throw error;
    }

    return data;
}