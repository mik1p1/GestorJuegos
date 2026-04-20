import { Navigate } from 'react-router-dom'

//componente que protege rutas privadas
//si no hay token en localStorage redirige al login
//si hay token muestra el contenido (children)
export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token')

  if (!token) {
    return <Navigate to="/login" />
  }

  return children
}