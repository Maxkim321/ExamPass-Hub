
const API_BASE_URL = 'http://localhost:3000/api';

const getToken = () => localStorage.getItem('token');

const request = async (endpoint, options = {}) => {
  const token = getToken();
  const headers = {
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  const config = {
    ...options,
    headers,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || '请求失败');
    }

    return data;
  } catch (error) {
    console.error('API 请求错误:', error);
    throw error;
  }
};

export const api = {
  auth: {
    register: (data) => request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    login: (data) => request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    getMe: () => request('/auth/me'),
    updateMe: (data) => request('/auth/me', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  },

  materials: {
    getList: (params = {}) => {
      const query = new URLSearchParams(params).toString();
      return request(`/materials${query ? `?${query}` : ''}`);
    },
    getDetail: (id) => request(`/materials/${id}`),
    upload: (formData) => request('/materials', {
      method: 'POST',
      body: formData,
    }),
    download: (id) => {
      const token = getToken();
      window.open(`${API_BASE_URL}/materials/${id}/download?token=${token}`, '_blank');
    },
    toggleFavorite: (id) => request(`/materials/${id}/favorite`, {
      method: 'POST',
    }),
    checkFavorite: (id) => request(`/materials/${id}/favorite/status`),
  },

  profile: {
    getFavorites: () => request('/profile/favorites'),
    getHistory: () => request('/profile/history'),
    getDownloads: () => request('/profile/downloads'),
    removeFavorite: (id) => request(`/profile/favorites/${id}`, {
      method: 'DELETE',
    }),
  },
};

export default api;

