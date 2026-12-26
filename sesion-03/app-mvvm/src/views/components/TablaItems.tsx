import type { Item } from '../../models/Item'

type Props = {
  items: Item[]
  idSeleccionado?: number
  alSeleccionar: (id: number) => void
}

export default function TablaItems({ items, idSeleccionado, alSeleccionar }: Props) {
  if (items.length === 0) return <p>No hay items con ese filtro.</p>

  return (
    <table>
      <thead>
        <tr><th>ID</th><th>Nombre</th></tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr
            key={item.id}
            className={item.id === idSeleccionado ? 'seleccionado' : ''}
            onClick={() => alSeleccionar(item.id)}
          >
            <td>{item.id}</td>
            <td><button className="enlace">{item.nombre}</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
