import { Link, useNavigate } from 'react-router-dom'

//barra de navegacion usando navbar de daisyui
export default function Navbar() {
  const navigate = useNavigate()
  const username = localStorage.getItem('username')

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('username')
    navigate('/login')
  }

  return (
    <div className="navbar bg-gray-800 px-6">
      <div className="flex-1">
        <Link to="/" className="text-white text-xl font-bold">
          🎮 GameVault
        </Link>
      </div>
      <div className="flex-none flex items-center gap-4">
        {username ? (
          <>
            <Link to="/games" className="btn btn-ghost text-gray-300">
              Mis juegos
            </Link>
            <Link to="/stats" className="btn btn-ghost text-gray-300">
              Estadísticas
            </Link>
            <span className="text-gray-400">Hola, {username}</span>
            <button onClick={handleLogout} className="btn btn-error btn-sm">
              Cerrar sesión
            </button>
          </>
        ) : (
          <Link to="/login" className="btn btn-ghost text-gray-300">
            Iniciar sesión
          </Link>
        )}
      </div>
    </div>
  )
}