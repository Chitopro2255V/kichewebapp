import { useEffect, useRef } from 'react'
import { Faja } from './Faja'
import type { Partida } from './juego'
import { Kiche } from './Kiche'
import { lecciones } from './lecciones'
import { siguienteLeccion, type Progreso } from './progreso'

type Props = { partida: Partida; progreso: Progreso; alRepetir: () => void }

export function Resultado({ partida, progreso, alRepetir }: Props) {
  const { leccion, completada, puntos, dominadas, porRepasar } = partida
  const total = leccion.palabras.length
  const repasar = leccion.palabras.filter((p) => porRepasar.includes(p.kiche))
  const siguiente = completada ? siguienteLeccion(lecciones, progreso) : undefined
  const titulo = useRef<HTMLHeadingElement>(null)
  useEffect(() => titulo.current?.focus({ preventScroll: true }), [])

  return (
    <div className="ejercicio resultado">
      <Faja leccionId={leccion.id} total={total} tejidas={dominadas.length} />
      <main>
        <h1 ref={titulo} tabIndex={-1}>
          {completada ? `Completaste ${leccion.titulo.toLowerCase()}` : 'Te quedaste sin vidas'}
        </h1>
        <p className="resumen">
          {completada
            ? `Aprendiste ${total} palabras y sumaste ${puntos} puntos.`
            : `Llegaste a ${dominadas.length} de ${total} palabras, con ${puntos} puntos. Repasa estas y vuelve a intentarlo.`}
        </p>

        {repasar.length > 0 && (
          <section aria-labelledby="repasar">
            <h2 id="repasar">Para repasar</h2>
            <dl>
              {repasar.map((p) => (
                <div key={p.kiche}>
                  <dt>
                    <Kiche>{p.kiche}</Kiche>
                  </dt>
                  <dd>{p.espanol}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <div className="acciones">
          {siguiente && (
            <a className="boton principal" href={`#/leccion/${siguiente.id}`}>
              Seguir con {siguiente.titulo.toLowerCase()}
            </a>
          )}
          <button className={`boton ${siguiente ? '' : 'principal'}`} onClick={alRepetir}>
            Repetir lección
          </button>
          <a className="boton" href="#/">
            Ver lecciones
          </a>
        </div>
      </main>
    </div>
  )
}
