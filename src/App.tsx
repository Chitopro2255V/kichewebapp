import { useEffect, useState } from 'react'
import { Ejercicio } from './Ejercicio'
import { Inicio } from './Inicio'
import { buscarLeccion } from './lecciones'
import { borrar, guardar, leer } from './progreso'

const rutaActual = () => window.location.hash

/** `#/leccion/3` abre la lección 3; cualquier otra cosa es el inicio. */
function useRuta(): string {
  const [ruta, setRuta] = useState(rutaActual)
  useEffect(() => {
    const cambiar = () => {
      setRuta(rutaActual())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', cambiar)
    return () => window.removeEventListener('hashchange', cambiar)
  }, [])
  return ruta
}

export function App() {
  const ruta = useRuta()
  const [progreso, setProgreso] = useState(leer)
  const leccion = buscarLeccion(Number(ruta.match(/^#\/leccion\/(\d+)$/)?.[1]))

  if (leccion) {
    return (
      <Ejercicio
        key={leccion.id}
        leccion={leccion}
        progreso={progreso}
        alTerminar={(intento) => setProgreso(guardar(leccion.id, intento))}
      />
    )
  }
  return <Inicio progreso={progreso} alBorrar={() => setProgreso(borrar())} />
}
