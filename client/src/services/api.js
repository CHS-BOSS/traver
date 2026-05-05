import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const authAPI = {
  register: (username, password) => api.post('/auth/register', { username, password }),
  login: (username, password) => api.post('/auth/login', { username, password })
}

export const userAPI = {
  getUserData: () => api.get('/user/data'),
  updateUserData: (data) => api.put('/user/data', data),
  addPoints: (amount) => api.post('/user/points/add', { amount })
}

export const routesAPI = {
  getAllRoutes: () => api.get('/routes'),
  getRouteById: (id) => api.get(`/routes/${id}`),
  completeRoute: (id) => api.post(`/routes/${id}/complete`)
}

export default api
