import { Link } from 'react-router-dom'

//pagina 404, se muestra cuando la ruta no existe
export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-xl text-gray-400 mb-8">Página no encontrada</p>
      <Link to="/"
        className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold">
        Volver al inicio
      </Link>
    </div>
  )
}