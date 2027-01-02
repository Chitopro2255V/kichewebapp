import { useEffect, useState } from 'react'
import { buscarLeccion, buscarPractica } from './curso'
import { Diccionario } from './Diccionario'
import { Inicio } from './Inicio'
import { Leccion } from './Leccion'
import { Practica } from './Practica'
import { Traducir } from './Traducir'
import { borrar, claveDe, guardar, leer } from './progreso'

const rutaActual = () => window.location.hash

/** `#/leccion/saludos/saludar` abre una práctica; una ruta que no existe es el inicio. */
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
  const [, seccion, leccionId, practicaId] = useRuta().split('/')
  const [progreso, setProgreso] = useState(leer)

  if (seccion === 'diccionario') return <Diccionario />
  if (seccion === 'traducir') return <Traducir />

  const leccion = seccion === 'leccion' ? buscarLeccion(leccionId) : undefined
  if (!leccion) return <Inicio progreso={progreso} alBorrar={() => setProgreso(borrar())} />

  const practica = buscarPractica(leccion, practicaId)
  if (!practica) return <Leccion key={leccion.id} leccion={leccion} progreso={progreso} />

  const clave = claveDe(leccion, practica)
  return (
    <Practica
      key={clave}
      leccion={leccion}
      practica={practica}
      progreso={progreso}
      alTerminar={(intento) => setProgreso(guardar(clave, intento))}
    />
  )
}
