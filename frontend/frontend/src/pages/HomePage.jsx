import { Link } from 'react-router-dom'

//pagina publica de inicio, la ve cualquiera sin login
export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <h1 className="text-5xl font-bold mb-4">🎮 GameVault</h1>
      <p className="text-xl text-gray-400 mb-8">
        Tu colección de videojuegos en un solo lugar
      </p>
      <div className="flex gap-4">
        <Link to="/login"
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold">
          Iniciar sesión
        </Link>
        <Link to="/register"
          className="bg-gray-700 hover:bg-gray-600 px-6 py-3 rounded-lg font-semibold">
          Registrarse
        </Link>
      </div>
    </div>
  )
}