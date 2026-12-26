// VIEWMODEL: estado y lógica de la página de items
import { useState } from 'react'
import type { Item } from '../models/Item'
import * as modelo from '../models/itemsModel'

export function useItemsViewModel(filtro?: string) {
  const [seleccionado, setSeleccionado] = useState<Item | null>(null)
  const [busqueda, setBusqueda] = useState('')
  const [noEncontrado, setNoEncontrado] = useState<string | null>(null)

  const items = filtro ? modelo.filtrar(filtro) : modelo.obtenerTodos()

  const seleccionar = (id: number) => setSeleccionado(modelo.obtenerPorId(id))

  const buscar = () => {
    if (!busqueda.trim()) return
    const item = modelo.buscar(busqueda)
    if (item) setSeleccionado(item)
    else setNoEncontrado(busqueda.trim())
  }

  const cerrarDialogo = () => setNoEncontrado(null)

  return { items, seleccionado, seleccionar, busqueda, setBusqueda, buscar, noEncontrado, cerrarDialogo }
}
