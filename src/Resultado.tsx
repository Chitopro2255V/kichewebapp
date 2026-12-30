import { useEffect, useRef } from 'react'
import { completo, type Leccion, type Practica } from './curso'
import { Faja } from './Faja'
import type { Partida } from './juego'
import { Lista } from './Lista'
import { claveDe, siguientePractica, type Progreso } from './progreso'

type Props = {
  leccion: Leccion
  practica: Practica
  partida: Partida
  progreso: Progreso
  alRepetir: () => void
}

export function Resultado({ leccion, practica, partida, progreso, alRepetir }: Props) {
  const { ejercicios, completada, puntos, dominadas, porRepasar } = partida
  const total = ejercicios.length
  const repasar = ejercicios.filter((e) => porRepasar.includes(e.id))
  const siguiente = completada ? siguientePractica(progreso, claveDe(leccion, practica)) : undefined
  const mismaLeccion = siguiente?.leccion === leccion
  const titulo = useRef<HTMLHeadingElement>(null)
  useEffect(() => titulo.current?.focus({ preventScroll: true }), [])

  return (
    <div className="ejercicio resultado">
      <Faja leccionId={leccion.id} total={total} tejidas={dominadas.length} />
      <main>
        <h1 ref={titulo} tabIndex={-1}>
          {completada ? `Completaste “${practica.titulo}”` : 'Te quedaste sin vidas'}
        </h1>
        <p className="resumen">
          {completada
            ? `Resolviste ${total} ejercicios y sumaste ${puntos} puntos.`
            : `Llegaste a ${dominadas.length} de ${total} ejercicios, con ${puntos} puntos. Repasa y vuelve a intentarlo.`}
        </p>

        {repasar.length > 0 && (
          <section aria-labelledby="repasar">
            <h2 id="repasar">Para repasar</h2>
            <Lista palabras={repasar.map((e) => ({ kiche: completo(e), espanol: e.espanol }))} />
          </section>
        )}

        <div className="acciones">
          {siguiente && (
            <a
              className="boton principal"
              href={`#/leccion/${siguiente.leccion.id}${mismaLeccion ? `/${siguiente.practica.id}` : ''}`}
            >
              Siguiente: {(mismaLeccion ? siguiente.practica : siguiente.leccion).titulo}
            </a>
          )}
          <button className={`boton ${siguiente ? '' : 'principal'}`} onClick={alRepetir}>
            Repetir práctica
          </button>
          <a className="boton" href={`#/leccion/${leccion.id}`}>
            Volver a la lección
          </a>
        </div>
      </main>
    </div>
  )
}
