import { useEffect, useRef, useState } from 'react'
import { Faja } from './Faja'
import { nuevaPartida, responder, saltar, siguiente, VIDAS, type Partida } from './juego'
import { Kiche } from './Kiche'
import { todasLasPalabras, type Leccion } from './lecciones'
import type { Intento, Progreso } from './progreso'
import { Resultado } from './Resultado'

type Props = { leccion: Leccion; progreso: Progreso; alTerminar: (intento: Intento) => void }

const vidasTexto = (n: number) => (n === 1 ? '1 vida' : `${n} vidas`)

export function Ejercicio({ leccion, progreso, alTerminar }: Props) {
  const [partida, setPartida] = useState(() => nuevaPartida(leccion, todasLasPalabras))
  const pregunta = useRef<HTMLHeadingElement>(null)
  const boton = useRef<HTMLButtonElement>(null)

  const { fase, opciones, cola, vidas, puntos, elegida, dominadas } = partida
  const actual = cola[0]
  const acerto = elegida === actual?.kiche

  const elegir = (opcion: string) => setPartida(responder(partida, opcion))
  const saltarla = () => setPartida(saltar(partida, todasLasPalabras))
  const avanzar = () => {
    const nueva = siguiente(partida, todasLasPalabras)
    setPartida(nueva)
    if (nueva.fase === 'fin') {
      alTerminar({ puntos: nueva.puntos, dominadas: nueva.dominadas.length, completada: nueva.completada })
      window.scrollTo(0, 0)
    }
  }

  // Teclas 1 a 4 para responder. Enter ya funciona: "Siguiente" recibe el foco.
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return
      const opcion = opciones[Number(e.key) - 1]
      if (opcion) setPartida((p) => responder(p, opcion))
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [opciones])

  useEffect(() => {
    if (fase === 'respuesta') boton.current?.focus()
    if (fase === 'pregunta') pregunta.current?.focus({ preventScroll: true })
  }, [fase, actual])

  if (fase === 'fin' || !actual) {
    return (
      <Resultado
        partida={partida}
        progreso={progreso}
        alRepetir={() => setPartida(nuevaPartida(leccion, todasLasPalabras))}
      />
    )
  }

  return (
    <div className="ejercicio">
      <header className="marcador">
        <a className="enlace" href="#/">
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
        total={leccion.palabras.length}
        tejidas={dominadas.length}
        animar={fase === 'respuesta' && acerto}
      />

      <main>
        <h1 ref={pregunta} tabIndex={-1}>
          <span className="instruccion">¿Cómo se dice en k’iche’?</span>
          <span className="palabra">{actual.espanol}</span>
        </h1>

        <ul className="opciones">
          {opciones.map((opcion, i) => (
            <li key={opcion}>
              <button
                className={`opcion ${claseDe(partida, opcion)}`}
                aria-disabled={fase === 'respuesta'}
                onClick={() => elegir(opcion)}
              >
                <span className="tecla" aria-hidden="true">
                  {i + 1}
                </span>
                <Kiche>{opcion}</Kiche>
              </button>
            </li>
          ))}
        </ul>

        <div className="pie">
          <p className="aviso" aria-live="polite">
            {fase === 'respuesta' &&
              (acerto ? (
                `Correcto, ${partida.ganados} puntos más.`
              ) : (
                <>
                  Se dice <Kiche>{actual.kiche}</Kiche>
                  <span className="restan">
                    {vidas > 0 ? `Te queda${vidas === 1 ? '' : 'n'} ${vidasTexto(vidas)}.` : 'Te quedaste sin vidas.'}
                  </span>
                </>
              ))}
          </p>
          {fase === 'respuesta' ? (
            <button ref={boton} className="boton principal" onClick={avanzar}>
              {vidas === 0 || (acerto && cola.length === 1) ? 'Ver resultado' : 'Siguiente'}
            </button>
          ) : (
            <button className="boton" onClick={saltarla}>
              Saltar
            </button>
          )}
        </div>
      </main>
    </div>
  )
}

function claseDe({ fase, cola, elegida }: Partida, opcion: string): string {
  if (fase !== 'respuesta') return ''
  if (opcion === cola[0]!.kiche) return 'correcta'
  return opcion === elegida ? 'incorrecta' : 'apagada'
}
