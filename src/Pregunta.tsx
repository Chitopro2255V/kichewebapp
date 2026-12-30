import { useEffect, useRef, useState } from 'react'
import { completo, escribir, respuestaDe, type Ejercicio } from './curso'
import type { Partida } from './juego'
import { Kiche } from './Kiche'
import { vidasTexto } from './vidas'

type Props = {
  partida: Partida
  alResponder: (respuesta: string) => void
  alSaltar: () => void
  alAvanzar: () => void
}

/** Una pregunta. Se monta de nuevo en cada turno, así que su estado empieza limpio. */
export function Pregunta({ partida, alResponder, alSaltar, alAvanzar }: Props) {
  const { fase, opciones, cola, vidas, elegida, ganados } = partida
  const actual = cola[0]!
  const respondida = fase === 'respuesta'
  const acerto = elegida === respuestaDe(actual)
  const ordenar = actual.tipo === 'frase'

  /** Al ordenar una frase: qué fichas están puestas, en orden. */
  const [puestas, setPuestas] = useState<number[]>([])
  const completa = puestas.length === opciones.length

  const titulo = useRef<HTMLHeadingElement>(null)
  const boton = useRef<HTMLButtonElement>(null)
  useEffect(() => titulo.current?.focus({ preventScroll: true }), [])
  useEffect(() => {
    if (respondida || completa) boton.current?.focus()
  }, [respondida, completa])

  // Teclas 1 a 4 para responder. Enter ya funciona: el botón que sigue recibe el foco.
  useEffect(() => {
    if (ordenar || respondida) return
    const tecla = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return
      const opcion = opciones[Number(e.key) - 1]
      if (opcion) alResponder(opcion)
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [ordenar, respondida, opciones, alResponder])

  return (
    <main>
      <h1 ref={titulo} tabIndex={-1}>
        <Enunciado ejercicio={actual} respondida={respondida} />
      </h1>

      {ordenar ? (
        <Fichas
          fichas={opciones}
          puestas={puestas}
          alCambiar={setPuestas}
          resultado={respondida ? (acerto ? 'correcta' : 'incorrecta') : ''}
        />
      ) : (
        <ul className="opciones">
          {opciones.map((opcion, i) => (
            <li key={opcion}>
              <button
                className={`opcion ${respondida ? claseDe(opcion, respuestaDe(actual), elegida) : ''}`}
                aria-disabled={respondida}
                onClick={() => alResponder(opcion)}
              >
                <span className="tecla" aria-hidden="true">
                  {i + 1}
                </span>
                <Kiche>{opcion}</Kiche>
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="pie">
        <p className="aviso" aria-live="polite">
          {respondida &&
            (acerto ? (
              `Correcto, ${ganados} puntos más.`
            ) : (
              <>
                {ordenar ? 'La frase es ' : 'Se dice '}
                <Kiche>{completo(actual)}</Kiche>
                <span className="restan">
                  {vidas > 0 ? `Te queda${vidas === 1 ? '' : 'n'} ${vidasTexto(vidas)}.` : 'Te quedaste sin vidas.'}
                </span>
              </>
            ))}
        </p>
        <div className="botones">
          {!respondida && (
            <button className="boton" onClick={alSaltar}>
              Saltar
            </button>
          )}
          {respondida ? (
            <button ref={boton} className="boton principal" onClick={alAvanzar}>
              {vidas === 0 || (acerto && cola.length === 1) ? 'Ver resultado' : 'Siguiente'}
            </button>
          ) : (
            ordenar && (
              <button
                ref={boton}
                className="boton principal"
                disabled={!completa}
                onClick={() => alResponder(puestas.map((i) => opciones[i]).join(' '))}
              >
                Comprobar
              </button>
            )
          )}
        </div>
      </div>
    </main>
  )
}

function Enunciado({ ejercicio, respondida }: { ejercicio: Ejercicio; respondida: boolean }) {
  if (ejercicio.tipo === 'forma') {
    const [antes, despues] = ejercicio.frase.split('___')
    return (
      <>
        <span className="instruccion">Completa la frase</span>
        <span lang="quc" className="frase kiche">
          {escribir(antes!)}
          <span className={`hueco ${respondida ? 'lleno' : ''}`}>
            {respondida ? escribir(ejercicio.respuesta) : <span className="oculto">espacio en blanco</span>}
          </span>
          {escribir(despues!)}
        </span>
        <span className="espanol">
          {escribir(ejercicio.espanol)}
          {ejercicio.pista && <span className="pista"> ({ejercicio.pista})</span>}
        </span>
      </>
    )
  }
  return (
    <>
      <span className="instruccion">
        {ejercicio.tipo === 'frase' ? 'Ordena la frase en k’iche’' : '¿Cómo se dice en k’iche’?'}
      </span>
      <span className={ejercicio.tipo}>{escribir(ejercicio.espanol)}</span>
    </>
  )
}

const claseDe = (opcion: string, correcta: string, elegida: string | null) =>
  opcion === correcta ? 'correcta' : opcion === elegida ? 'incorrecta' : 'apagada'

type PropsFichas = {
  fichas: string[]
  puestas: number[]
  alCambiar: (puestas: number[]) => void
  resultado: '' | 'correcta' | 'incorrecta'
}

function Fichas({ fichas, puestas, alCambiar, resultado }: PropsFichas) {
  const banco = useRef<HTMLUListElement>(null)
  const quitar = (i: number) => {
    alCambiar(puestas.filter((x) => x !== i))
    // La ficha vuelve a su lugar, y el foco con ella.
    banco.current?.querySelectorAll('button')[i]?.focus()
  }
  return (
    <>
      <ol className={`renglon-frase ${resultado}`} aria-label="Tu frase">
        {puestas.map((i) => (
          <li key={i}>
            <button className="ficha" aria-disabled={!!resultado} onClick={() => !resultado && quitar(i)}>
              <Kiche>{fichas[i]!}</Kiche>
            </button>
          </li>
        ))}
      </ol>
      <ul ref={banco} className="fichas" aria-label="Palabras para ordenar">
        {fichas.map((ficha, i) => {
          const usada = puestas.includes(i)
          return (
            <li key={i}>
              <button
                className="ficha"
                aria-disabled={usada || !!resultado}
                onClick={() => !usada && !resultado && alCambiar([...puestas, i])}
              >
                <Kiche>{ficha}</Kiche>
              </button>
            </li>
          )
        })}
      </ul>
    </>
  )
}
