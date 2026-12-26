import type { FormEvent } from 'react'

type Props = {
  valor: string
  alCambiar: (valor: string) => void
  alBuscar: () => void
}

export default function Buscador({ valor, alCambiar, alBuscar }: Props) {
  const enviar = (e: FormEvent) => {
    e.preventDefault()
    alBuscar()
  }

  return (
    <form className="buscador" onSubmit={enviar}>
      <input
        aria-label="Buscar item por ID o nombre"
        placeholder="Buscar por ID o nombre"
        value={valor}
        onChange={(e) => alCambiar(e.target.value)}
      />
      <button type="submit">Buscar</button>
    </form>
  )
}
