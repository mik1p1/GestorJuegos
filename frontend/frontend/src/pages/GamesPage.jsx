import { useState, useEffect } from 'react'
import { getGames, createGame, updateGame, deleteGame } from '../services/api'

//pagina privada que muestra la lista de juegos y permite crear, editar y borrar
//usa componentes de daisyui: table, modal y badge
export default function GamesPage() {
  const [games, setGames] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [showDelete, setShowDelete] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const [form, setForm] = useState({
    title: '', genre: '', platform: '', status: 'PENDING', rating: 5
  })

  //carga los juegos del backend al entrar en la pagina
  useEffect(() => {
    loadGames()
  }, [])

  const loadGames = async () => {
    try {
      const res = await getGames()
      setGames(res.data)
    } catch (err) {
      console.error('error cargando juegos', err)
    }
  }

  //abre el modal vacio para crear un juego nuevo
  const handleNew = () => {
    setEditing(null)
    setForm({ title: '', genre: '', platform: '', status: 'PENDING', rating: 5 })
    setShowModal(true)
  }

  //abre el modal con los datos del juego para editarlo
  const handleEdit = (game) => {
    setEditing(game)
    setForm({
      title: game.title,
      genre: game.genre,
      platform: game.platform,
      status: game.status,
      rating: game.rating
    })
    setShowModal(true)
  }

  //abre el dialogo de confirmacion para borrar
  const handleDeleteClick = (game) => {
    setDeleting(game)
    setShowDelete(true)
  }

  //envia el formulario: si estamos editando hace PUT, si no hace POST
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editing) {
        await updateGame(editing.id, form)
      } else {
        await createGame(form)
      }
      setShowModal(false)
      loadGames()
    } catch (err) {
      console.error('error guardando juego', err)
    }
  }

  //confirma el borrado del juego
  const handleDeleteConfirm = async () => {
    try {
      await deleteGame(deleting.id)
      setShowDelete(false)
      setDeleting(null)
      loadGames()
    } catch (err) {
      console.error('error borrando juego', err)
    }
  }

  //devuelve la clase de badge de daisyui segun el estado
  const statusBadge = (status) => {
    if (status === 'COMPLETED') return 'badge badge-success'
    if (status === 'PLAYING') return 'badge badge-warning'
    return 'badge badge-ghost'
  }

  const statusText = (status) => {
    if (status === 'COMPLETED') return 'Completado'
    if (status === 'PLAYING') return 'Jugando'
    return 'Pendiente'
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Mis videojuegos</h1>
          <button onClick={handleNew} className="btn btn-primary">
            + Añadir juego
          </button>
        </div>

        {games.length === 0 ? (
          <p className="text-gray-400 text-center mt-20">
            No tienes juegos todavía. ¡Añade el primero!
          </p>
        ) : (
          <div className="overflow-x-auto">
            {/* componente table de daisyui */}
            <table className="table table-zebra">
              <thead>
                <tr>
                  <th>Título</th>
                  <th>Género</th>
                  <th>Plataforma</th>
                  <th>Estado</th>
                  <th>Nota</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {games.map((game) => (
                  <tr key={game.id}>
                    <td className="font-semibold">{game.title}</td>
                    <td>{game.genre}</td>
                    <td>{game.platform}</td>
                    <td>
                      {/* componente badge de daisyui */}
                      <span className={statusBadge(game.status)}>
                        {statusText(game.status)}
                      </span>
                    </td>
                    <td>{game.rating}/10</td>
                    <td className="flex gap-2">
                      <button onClick={() => handleEdit(game)}
                        className="btn btn-warning btn-sm">
                        Editar
                      </button>
                      <button onClick={() => handleDeleteClick(game)}
                        className="btn btn-error btn-sm">
                        Borrar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* componente modal de daisyui para crear o editar */}
      {showModal && (
        <div className="modal modal-open">
          <div className="modal-box bg-gray-800">
            <h3 className="font-bold text-lg mb-4">
              {editing ? 'Editar juego' : 'Nuevo juego'}
            </h3>
            <form onSubmit={handleSubmit}>
              <input type="text" placeholder="Título" required
                value={form.title}
                onChange={(e) => setForm({...form, title: e.target.value})}
                className="input input-bordered w-full mb-3" />
              <input type="text" placeholder="Género"
                value={form.genre}
                onChange={(e) => setForm({...form, genre: e.target.value})}
                className="input input-bordered w-full mb-3" />
              <input type="text" placeholder="Plataforma"
                value={form.platform}
                onChange={(e) => setForm({...form, platform: e.target.value})}
                className="input input-bordered w-full mb-3" />
              <select
                value={form.status}
                onChange={(e) => setForm({...form, status: e.target.value})}
                className="select select-bordered w-full mb-3">
                <option value="PENDING">Pendiente</option>
                <option value="PLAYING">Jugando</option>
                <option value="COMPLETED">Completado</option>
              </select>
              <input type="number" placeholder="Nota (1-10)" min="1" max="10"
                value={form.rating}
                onChange={(e) => setForm({...form, rating: parseInt(e.target.value)})}
                className="input input-bordered w-full mb-6" />
              <div className="modal-action">
                <button type="submit" className="btn btn-primary">
                  {editing ? 'Guardar' : 'Crear'}
                </button>
                <button type="button" onClick={() => setShowModal(false)}
                  className="btn">
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* componente modal de daisyui para confirmar borrado */}
      {showDelete && (
        <div className="modal modal-open">
          <div className="modal-box bg-gray-800 text-center">
            <h3 className="font-bold text-lg mb-4">¿Eliminar juego?</h3>
            <p className="text-gray-400 mb-6">
              Vas a eliminar <strong>{deleting.title}</strong>. Esta acción no se puede deshacer.
            </p>
            <div className="modal-action justify-center">
              <button onClick={handleDeleteConfirm} className="btn btn-error">
                Eliminar
              </button>
              <button onClick={() => setShowDelete(false)} className="btn">
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}