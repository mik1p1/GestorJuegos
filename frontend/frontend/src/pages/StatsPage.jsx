import { useState, useEffect } from 'react'
import { getGames } from '../services/api'

//segunda pagina privada: estadisticas de la coleccion
//usa componente card de daisyui
export default function StatsPage() {
  const [games, setGames] = useState([])

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getGames()
        setGames(res.data)
      } catch (err) {
        console.error('error cargando juegos', err)
      }
    }
    load()
  }, [])

  const total = games.length
  const completed = games.filter(g => g.status === 'COMPLETED').length
  const playing = games.filter(g => g.status === 'PLAYING').length
  const pending = games.filter(g => g.status === 'PENDING').length
  const avgRating = total > 0
    ? (games.reduce((sum, g) => sum + (g.rating || 0), 0) / total).toFixed(1)
    : 0

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Estadísticas</h1>
        <div className="grid grid-cols-2 gap-6">
          {/* componente card de daisyui */}
          <div className="card bg-gray-800 shadow-xl">
            <div className="card-body items-center text-center">
              <h2 className="card-title text-4xl text-blue-400">{total}</h2>
              <p className="text-gray-400">Total de juegos</p>
            </div>
          </div>
          <div className="card bg-gray-800 shadow-xl">
            <div className="card-body items-center text-center">
              <h2 className="card-title text-4xl text-green-400">{completed}</h2>
              <p className="text-gray-400">Completados</p>
            </div>
          </div>
          <div className="card bg-gray-800 shadow-xl">
            <div className="card-body items-center text-center">
              <h2 className="card-title text-4xl text-yellow-400">{playing}</h2>
              <p className="text-gray-400">Jugando</p>
            </div>
          </div>
          <div className="card bg-gray-800 shadow-xl">
            <div className="card-body items-center text-center">
              <h2 className="card-title text-4xl text-gray-400">{pending}</h2>
              <p className="text-gray-400">Pendientes</p>
            </div>
          </div>
        </div>
        <div className="card bg-gray-800 shadow-xl mt-6">
          <div className="card-body items-center text-center">
            <h2 className="card-title text-4xl text-purple-400">{avgRating}</h2>
            <p className="text-gray-400">Nota media</p>
          </div>
        </div>
      </div>
    </div>
  )
}