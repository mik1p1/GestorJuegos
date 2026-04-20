import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { registerUser } from '../services/api'

//pagina de registro, crea un usuario nuevo y redirige al login
export default function RegisterPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await registerUser({ username, password })
      setSuccess('Usuario creado correctamente')
      setTimeout(() => navigate('/login'), 1500)
    } catch (err) {
      setError('Error al registrar, el usuario ya existe')
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <form onSubmit={handleSubmit}
        className="bg-gray-800 p-8 rounded-lg shadow-lg w-96">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          Crear cuenta
        </h2>
        {error && (
          <p className="text-red-400 text-sm mb-4 text-center">{error}</p>
        )}
        {success && (
          <p className="text-green-400 text-sm mb-4 text-center">{success}</p>
        )}
        <input type="text" placeholder="Usuario"
          value={username} onChange={(e) => setUsername(e.target.value)}
          className="w-full p-3 mb-4 bg-gray-700 text-white rounded-lg
            border border-gray-600 focus:border-blue-500 focus:outline-none" />
        <input type="password" placeholder="Contraseña"
          value={password} onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-6 bg-gray-700 text-white rounded-lg
            border border-gray-600 focus:border-blue-500 focus:outline-none" />
        <button type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white
            font-semibold py-3 rounded-lg">
          Registrarse
        </button>
        <p className="text-gray-400 text-sm mt-4 text-center">
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" className="text-blue-400 hover:underline">
            Inicia sesión
          </Link>
        </p>
      </form>
    </div>
  )
}