import { useEffect, useRef, type ReactNode } from 'react'

type Props = {
  titulo: string
  children: ReactNode
  alCerrar: () => void
}

export default function Modal({ titulo, children, alCerrar }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (ref.current && !ref.current.open) ref.current.showModal()
  }, [])

  return (
    <dialog ref={ref} onClose={alCerrar}>
      <h2>{titulo}</h2>
      <p>{children}</p>
      <form method="dialog">
        <button>Cerrar</button>
      </form>
    </dialog>
  )
}
