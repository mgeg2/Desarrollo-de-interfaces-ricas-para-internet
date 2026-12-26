import type { Item } from '../../models/Item'

type Props = {
  item: Item | null
}

export default function DetalleItem({ item }: Props) {
  return (
    <aside className="cuadro">
      <h2>Item seleccionado</h2>
      {item ? (
        <dl>
          <dt>ID</dt><dd>{item.id}</dd>
          <dt>Nombre</dt><dd>{item.nombre}</dd>
          <dt>Precio</dt><dd>{item.precio.toFixed(2)} €</dd>
          <dt>Categoría</dt><dd>{item.categoria}</dd>
          <dt>Stock</dt><dd>{item.stock}</dd>
        </dl>
      ) : (
        <p>Pulsa un item de la tabla o usa el buscador.</p>
      )}
    </aside>
  )
}
