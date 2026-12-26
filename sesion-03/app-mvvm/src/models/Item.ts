export type Item = {
  id: number
  nombre: string
  precio: number
  categoria: string
  stock: number
}

export type DiccionarioItems = Record<number, Item>
