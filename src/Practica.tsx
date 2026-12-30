import { useState } from 'react'
import { ejerciciosDe, respuestaDe, type Leccion, type Practica as Datos } from './curso'
import { Faja } from './Faja'
import { nuevaPartida, responder, saltar, siguiente, VIDAS } from './juego'
import { Pregunta } from './Pregunta'
import type { Intento, Progreso } from './progreso'
import { Resultado } from './Resultado'
import { vidasTexto } from './vidas'

type Props = { leccion: Leccion; practica: Datos; progreso: Progreso; alTerminar: (intento: Intento) => void }

export function Practica({ leccion, practica, progreso, alTerminar }: Props) {
  const empezar = () => nuevaPartida(ejerciciosDe(practica))
  const [partida, setPartida] = useState(empezar)
  const { fase, cola, vidas, puntos, elegida, dominadas, ejercicios, turno } = partida

  if (fase === 'fin') {
    return (
      <Resultado
        leccion={leccion}
        practica={practica}
        partida={partida}
        progreso={progreso}
        alRepetir={() => setPartida(empezar())}
      />
    )
  }

  const avanzar = () => {
    const nueva = siguiente(partida)
    setPartida(nueva)
    if (nueva.fase === 'fin') {
      alTerminar({ puntos: nueva.puntos, dominadas: nueva.dominadas.length, completada: nueva.completada })
      window.scrollTo(0, 0)
    }
  }

  return (
    <div className="ejercicio">
      <header className="marcador">
        <a className="enlace" href={`#/leccion/${leccion.id}`}>
          Salir
        </a>
        <span className="vidas" role="img" aria-label={vidasTexto(vidas)}>
          {Array.from({ length: VIDAS }, (_, i) => (
            <svg key={i} viewBox="0 0 11 9" shapeRendering="crispEdges" className={i < vidas ? '' : 'perdida'}>
              <path d="M2 0h2v1h1v1h1V1h1V0h2v1h1v1h1v2h-1v1H9v1H8v1H7v1H6v1H5V8H4V7H3V6H2V5H1V4H0V2h1V1h1z" />
            </svg>
          ))}
        </span>
        <span className="puntos">{puntos} puntos</span>
      </header>

      <Faja
        leccionId={leccion.id}
        total={ejercicios.length}
        tejidas={dominadas.length}
        animar={fase === 'respuesta' && elegida === respuestaDe(cola[0]!)}
      />

      <Pregunta
        key={turno}
        partida={partida}
        alResponder={(respuesta) => setPartida((p) => responder(p, respuesta))}
        alSaltar={() => setPartida(saltar(partida))}
        alAvanzar={avanzar}
      />
    </div>
  )
}
