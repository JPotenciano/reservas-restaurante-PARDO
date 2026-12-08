import { API_URL, apiClient } from './api.js'

export const reservasService = {
  list: async () => (await apiClient.get('/reservations')).data,
  subscribe: (onChange) => {
    const source = new EventSource(`${API_URL}/reservations/events`)
    source.addEventListener('reservations-changed', onChange)
    return () => source.close()
  },
  getById: async (id) => (await apiClient.get(`/reservations/${encodeURIComponent(id)}`)).data,
  create: async (reservation) => (await apiClient.post('/reservations', reservation)).data,
  update: async (id, changes) => (await apiClient.patch(`/reservations/${encodeURIComponent(id)}`, changes)).data,
  remove: async (id) => (await apiClient.delete(`/reservations/${encodeURIComponent(id)}`)).data,
}

export const authService = {
  register: async (name, email, password) =>
    (await apiClient.post('/auth/register', { name, email, password })).data,
  login: async (email, password) =>
    (await apiClient.post('/auth/login', { email, password })).data,
  profile: async () => (await apiClient.get('/auth/profile')).data,
}
