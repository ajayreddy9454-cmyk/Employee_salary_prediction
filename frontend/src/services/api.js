const API_BASE = '/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const message =
      data?.detail ||
      (Array.isArray(data?.detail) ? data.detail.map((d) => d.msg).join(', ') : null) ||
      `Request failed with status ${response.status}`;
    throw new Error(typeof message === 'string' ? message : JSON.stringify(message));
  }

  return data;
}

export const api = {
  getHealth: () => request('/health'),
  getModelInfo: () => request('/model-info'),
  predictSalary: (payload) =>
    request('/predict', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  getHistory: () => request('/history'),
  deleteHistory: (id) =>
    request(`/history/${id}`, {
      method: 'DELETE',
    }),
};

