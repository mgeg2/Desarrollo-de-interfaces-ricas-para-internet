import { NavLink, useMatch, useNavigate } from 'react-router-dom'

export default function Menu() {
  const navigate = useNavigate()
  const enAyuda = useMatch('/ayuda/*')

  return (
    <nav className="menu">
      {/* NavLink añade la clase "active" a la página actual */}
      <NavLink to="/" end>Inicio</NavLink>
      <NavLink to="/items">Items</NavLink>
      <button className={enAyuda ? 'active' : ''} onClick={() => navigate('/ayuda')}>
        Ayuda
      </button>
    </nav>
  )
}
