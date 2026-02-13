const API_BASE = '/api';

async function fetchAPI(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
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
