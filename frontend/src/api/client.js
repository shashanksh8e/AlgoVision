import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || ''

export const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('algovision_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('algovision_token')
      localStorage.removeItem('algovision_user')
      if (!window.location.pathname.includes('/login')) {
        window.dispatchEvent(new Event('auth:logout'))
      }
    }
    return Promise.reject(err)
  }
)

export const authApi = {
  signup: (data) => api.post('/api/auth/signup', data),
  login: (data) => api.post('/api/auth/login/json', data),
  me: () => api.get('/api/auth/me'),
}

export const progressApi = {
  dashboard: () => api.get('/api/progress/dashboard'),
  update: (data) => api.put('/api/progress', data),
  recordView: (algorithmId) => api.post(`/api/progress/view/${algorithmId}`),
}
