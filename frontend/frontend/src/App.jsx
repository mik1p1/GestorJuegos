import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import GamesPage from './pages/GamesPage'
import StatsPage from './pages/StatsPage'
import NotFoundPage from './pages/NotFoundPage'

//componente principal que define todas las rutas de la aplicacion
export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* rutas publicas */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* rutas privadas, redirigen a login si no hay token */}
        <Route path="/games" element={
          <ProtectedRoute><GamesPage /></ProtectedRoute>
        } />
        <Route path="/stats" element={
          <ProtectedRoute><StatsPage /></ProtectedRoute>
        } />

        {/* ruta 404 para cualquier url que no exista */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}