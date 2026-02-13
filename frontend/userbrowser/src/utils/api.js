const API_BASE = '/api';

async function fetchAPI(endpoint, options = {}) {
  const token = localStorage.getItem('userToken');
  
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers
  };

  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers,
    ...options
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'API request failed');
  }

  return data;
}

export const vehicleAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetchAPI(`/vehicles${query ? `?${query}` : ''}`);
  },
  
  getById: (id) => fetchAPI(`/vehicles/${id}`),
  
  getFeatured: () => fetchAPI('/vehicles/featured'),
  
  getStats: () => fetchAPI('/vehicles/stats')
};

export const inquiryAPI = {
  submit: (data) => fetchAPI('/inquiries', {
    method: 'POST',
    body: JSON.stringify(data)
  })
};

export const brandingAPI = {
  get: () => fetchAPI('/branding')
};

export const userAPI = {
  login: (email, password) => fetchAPI('/users/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  }),
  
  register: (userData) => fetchAPI('/users/register', {
    method: 'POST',
    body: JSON.stringify(userData)
  }),
  
  getProfile: () => fetchAPI('/users/profile'),
  
  getFavorites: () => fetchAPI('/users/favorites'),
  
  addFavorite: (vehicleId) => fetchAPI('/users/favorites', {
    method: 'POST',
    body: JSON.stringify({ vehicleId })
  }),
  
  removeFavorite: (vehicleId) => fetchAPI(`/users/favorites/${vehicleId}`, {
    method: 'DELETE'
  })
};

export default {
  vehicleAPI,
  inquiryAPI,
  brandingAPI,
  userAPI
};
