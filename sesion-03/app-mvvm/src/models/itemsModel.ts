// MODELO: diccionario de items indexado por id
import type { DiccionarioItems, Item } from './Item'

const items: DiccionarioItems = {
  1: { id: 1, nombre: 'Teclado mecánico', precio: 59.9, categoria: 'Periféricos', stock: 12 },
  2: { id: 2, nombre: 'Ratón inalámbrico', precio: 24.5, categoria: 'Periféricos', stock: 30 },
  3: { id: 3, nombre: 'Monitor 27 pulgadas', precio: 189, categoria: 'Pantallas', stock: 7 },
  4: { id: 4, nombre: 'Auriculares', precio: 39.95, categoria: 'Audio', stock: 18 },
  5: { id: 5, nombre: 'Altavoces', precio: 32, categoria: 'Audio', stock: 9 },
  6: { id: 6, nombre: 'Cámara web', precio: 45.75, categoria: 'Vídeo', stock: 15 },
}

// Minúsculas y sin tildes, para que "raton" encuentre "Ratón"
const normalizar = (texto: string) =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()

export const obtenerTodos = (): Item[] => Object.values(items)

export const obtenerPorId = (id: number): Item | null => items[id] ?? null

export const filtrar = (filtro: string): Item[] => {
  const f = normalizar(filtro)
  return obtenerTodos().filter(
    (i) => normalizar(i.nombre).includes(f) || normalizar(i.categoria).includes(f)
  )
}

// Busca por ID exacto o por nombre (primero exacto, luego parcial)
export const buscar = (texto: string): Item | null => {
  const t = normalizar(texto)
  if (/^\d+$/.test(t)) return obtenerPorId(Number(t))
  const todos = obtenerTodos()
  return (
    todos.find((i) => normalizar(i.nombre) === t) ??
    todos.find((i) => normalizar(i.nombre).includes(t)) ??
    null
  )
}
