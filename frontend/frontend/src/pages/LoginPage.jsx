import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { loginUser } from '../services/api'

//pagina de login, envia usuario y contraseña al backend
//si el login es correcto guarda el token en localStorage
export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await loginUser({ username, password })
      //guardamos el token y el nombre de usuario
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('username', res.data.username)
      //redirigimos a la pagina de juegos
      navigate('/games')
    } catch (err) {
      setError('Usuario o contraseña incorrectos')
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <form onSubmit={handleSubmit}
        className="bg-gray-800 p-8 rounded-lg shadow-lg w-96">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          Iniciar sesión
        </h2>
        {error && (
          <p className="text-red-400 text-sm mb-4 text-center">{error}</p>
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
          Entrar
        </button>
        <p className="text-gray-400 text-sm mt-4 text-center">
          ¿No tienes cuenta?{' '}
          <Link to="/register" className="text-blue-400 hover:underline">
            Regístrate
          </Link>
        </p>
      </form>
    </div>
  )
}