const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

async function request(path, options = {}) {
  const token = sessionStorage.getItem('pardo-admin-token')
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  }

  const response = await fetch(`${API_URL}${path}`, { ...options, headers })
  if (response.status === 204) return null

  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(data.message || 'No se pudo completar la operación.')
  }
  return data
}

export const reservationsApi = {
  list: () => request('/reservations'),
  subscribe: (onChange) => {
    const source = new EventSource(`${API_URL}/reservations/events`)
    source.addEventListener('reservations-changed', onChange)
    return () => source.close()
  },
  getById: (id) => request(`/reservations/${encodeURIComponent(id)}`),
  create: (reservation) => request('/reservations', {
    method: 'POST',
    body: JSON.stringify(reservation),
  }),
  update: (id, changes) => request(`/reservations/${id}`, {
    method: 'PUT',
    body: JSON.stringify(changes),
  }),
  remove: (id) => request(`/reservations/${id}`, { method: 'DELETE' }),
  login: (email, password) => request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  }),
}
