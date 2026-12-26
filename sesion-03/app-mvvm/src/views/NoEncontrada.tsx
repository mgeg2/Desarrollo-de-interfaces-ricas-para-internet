import { Link, useLocation } from 'react-router-dom'

export default function NoEncontrada() {
  const { pathname } = useLocation()
  return (
    <>
      <h1>Ruta no encontrada</h1>
      <p>La dirección <code>{pathname}</code> no existe.</p>
      <Link to="/">Volver al inicio</Link>
    </>
  )
}
