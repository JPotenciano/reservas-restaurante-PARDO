import axios from 'axios'

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

const client = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
})

client.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('pardo-admin-token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export function getApiErrorMessage(error, fallback = 'No se pudo completar la operación.') {
  return error.response?.data?.message || error.message || fallback
}

export const reservationsApi = {
  list: async () => (await client.get('/reservations')).data,
  subscribe: (onChange) => {
    const source = new EventSource(`${API_URL}/reservations/events`)
    source.addEventListener('reservations-changed', onChange)
    return () => source.close()
  },
  getById: async (id) => (await client.get(`/reservations/${encodeURIComponent(id)}`)).data,
  create: async (reservation) => (await client.post('/reservations', reservation)).data,
  update: async (id, changes) => (await client.patch(`/reservations/${encodeURIComponent(id)}`, changes)).data,
  remove: async (id) => (await client.delete(`/reservations/${encodeURIComponent(id)}`)).data,
  register: async (name, email, password) => (await client.post('/auth/register', { name, email, password })).data,
  login: async (email, password) => (await client.post('/auth/login', { email, password })).data,
  profile: async () => (await client.get('/auth/profile')).data,
}
