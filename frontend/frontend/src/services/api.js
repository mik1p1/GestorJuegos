import axios from 'axios'

//creamos una instancia de axios con la url base del backend
const api = axios.create({
  baseURL: 'http://localhost:8080/api'
})


api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

//funciones de autenticacion
export const loginUser = (data) => api.post('/auth/login', data)
export const registerUser = (data) => api.post('/auth/register', data)

//funciones del crud de videojuegos
export const getGames = () => api.get('/games')
export const createGame = (data) => api.post('/games', data)
export const updateGame = (id, data) => api.put(`/games/${id}`, data)
export const deleteGame = (id) => api.delete(`/games/${id}`)

export default api