import { Link } from 'react-router-dom'

export default function Inicio() {
  return (
    <>
      <h1>Inicio</h1>
      <p>Consulta el catálogo en la <Link to="/items">página de items</Link>.</p>
    </>
  )
}
