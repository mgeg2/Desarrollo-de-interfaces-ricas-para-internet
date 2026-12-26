import { NavLink, Outlet } from 'react-router-dom'

export default function Ayuda() {
  return (
    <>
      <h1>Ayuda</h1>
      <nav className="submenu">
        <NavLink to="preguntas-frecuentes">Preguntas más frecuentes</NavLink>
        <NavLink to="referencia">Referencia</NavLink>
      </nav>
      {/* Aquí se pinta la ruta anidada */}
      <Outlet />
    </>
  )
}

export function PreguntasFrecuentes() {
  return (
    <section>
      <h2>Preguntas más frecuentes</h2>
      <h3>¿Cómo veo los datos de un item?</h3>
      <p>En la página Items, pulsa sobre él en la tabla.</p>
      <h3>¿Cómo busco un item?</h3>
      <p>Escribe su ID o su nombre en el buscador y pulsa Buscar.</p>
    </section>
  )
}

export function Referencia() {
  return (
    <section>
      <h2>Referencia</h2>
      <ul>
        <li><code>/items</code> muestra todos los items.</li>
        <li><code>/items/audio</code> filtra por nombre o categoría.</li>
      </ul>
    </section>
  )
}
