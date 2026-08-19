const API_URL = process.env.NEXT_PUBLIC_API_URL!;

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!res.ok) {
    const errorBody = await res.json().catch(() => ({}));
    console.log('API Error:', errorBody); // ADD THIS LINE
    throw new Error(errorBody.error || `Request failed: ${res.status}`);
  }

  return res.json();
}

export const api = {
  getProducts: () => apiFetch<import('./types').Product[]>('/products'),
  getProduct: (slug: string) => apiFetch<import('./types').Product>(`/products/${slug}`),
  getCategories: () => apiFetch<import('./types').Category[]>('/categories'),
  createOrder: (data: import('./types').CreateOrderInput) =>
    apiFetch<import('./types').Order>('/orders', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  getOrder: (id: string, phone: string) =>
    apiFetch(`/orders/${id}?phone=${encodeURIComponent(phone)}`),

  createProduct: (data: any, token: string) =>
    apiFetch('/products', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    }),

  updateProduct: (id: string, data: any, token: string) =>
    apiFetch(`/products/${id}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    }),

  deleteProduct: (id: string, token: string) =>
    apiFetch(`/products/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    }),

  uploadImage: async (file: File, token: string) => {
    const formData = new FormData();
    formData.append('image', file);
    const res = await fetch(`${API_URL}/upload`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });
    if (!res.ok) throw new Error('Image upload failed');
    return res.json();
  },

  createCategory: (data: any, token: string) =>
    apiFetch('/categories', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    }),

  updateCategory: (id: string, data: any, token: string) =>
    apiFetch(`/categories/${id}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    }),

  getAdminOrders: (token: string) =>
    apiFetch('/orders', { headers: { Authorization: `Bearer ${token}` } }),

  updateOrderStatus: (id: string, status: string, token: string) =>
    apiFetch(`/orders/${id}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
    }),

  deleteCategory: (id: string, token: string) =>
    apiFetch(`/categories/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    }),
};

