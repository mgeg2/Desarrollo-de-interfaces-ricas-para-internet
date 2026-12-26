import { Navigate, Route, Routes } from 'react-router-dom'
import Menu from './views/components/Menu'
import Inicio from './views/Inicio'
import Items from './views/Items'
import Ayuda, { PreguntasFrecuentes, Referencia } from './views/Ayuda'
import NoEncontrada from './views/NoEncontrada'

export default function App() {
  return (
    <>
      <Menu />
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          {/* El signo ? hace que el parámetro sea opcional */}
          <Route path="/items/:filtro?" element={<Items />} />
          <Route path="/ayuda" element={<Ayuda />}>
            <Route index element={<Navigate to="preguntas-frecuentes" replace />} />
            <Route path="preguntas-frecuentes" element={<PreguntasFrecuentes />} />
            <Route path="referencia" element={<Referencia />} />
          </Route>
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
    </>
  )
}
