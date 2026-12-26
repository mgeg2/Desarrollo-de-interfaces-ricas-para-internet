// VISTA
import { Link, useParams } from 'react-router-dom'
import { useItemsViewModel } from '../viewmodels/useItemsViewModel'
import Buscador from './components/Buscador'
import TablaItems from './components/TablaItems'
import DetalleItem from './components/DetalleItem'
import Modal from './components/Modal'

export default function Items() {
  const { filtro } = useParams()
  const vm = useItemsViewModel(filtro)

  return (
    <>
      <h1>Items</h1>
      {filtro && (
        <p>
          Filtrando por «{filtro}». <Link to="/items">Ver todos</Link>
        </p>
      )}
      <Buscador valor={vm.busqueda} alCambiar={vm.setBusqueda} alBuscar={vm.buscar} />
      <div className="columnas">
        <TablaItems items={vm.items} idSeleccionado={vm.seleccionado?.id} alSeleccionar={vm.seleccionar} />
        <DetalleItem item={vm.seleccionado} />
      </div>
      {vm.noEncontrado && (
        <Modal titulo="Item no encontrado" alCerrar={vm.cerrarDialogo}>
          No se ha encontrado ningún item con «{vm.noEncontrado}».
        </Modal>
      )}
    </>
  )
}
