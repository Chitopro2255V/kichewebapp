import { useState } from 'react'
import { Faja } from './Faja'
import { Kiche } from './Kiche'
import { lecciones, niveles, todasLasPalabras, type Leccion } from './lecciones'
import { siguienteLeccion, type Avance, type Progreso } from './progreso'
import { saludoDeLaHora } from './saludo'
import { palabrasTejidas } from './tejido'

type Props = { progreso: Progreso; alBorrar: () => void }

export function Inicio({ progreso, alBorrar }: Props) {
  const saludo = saludoDeLaHora(new Date().getHours())
  const aprendidas = lecciones.reduce((n, l) => n + palabrasTejidas(l.palabras.length, progreso[l.id]), 0)
  const siguiente = siguienteLeccion(lecciones, progreso)
  const total = todasLasPalabras.length

  return (
    <div className="inicio">
      <header className="portada">
        <h1>Aprende k’iche’</h1>
        <p className="saludo">
          <Kiche>{saludo.kiche}</Kiche>
          <span className="traduccion">{saludo.espanol}</span>
        </p>
        <p className="resumen">
          {aprendidas === 0
            ? `${total} palabras en ${lecciones.length} lecciones cortas. Cada palabra que aprendes teje un tramo de tu faja.`
            : siguiente
              ? `Llevas ${aprendidas} de ${total} palabras.`
              : `Aprendiste las ${total} palabras. Repite una lección para que no se te olviden.`}
        </p>
        {siguiente && (
          <a className="boton principal" href={`#/leccion/${siguiente.id}`}>
            {aprendidas === 0 ? 'Empezar' : 'Continuar'} con {siguiente.titulo.toLowerCase()}
          </a>
        )}
      </header>

      <main>
        {niveles.map((nivel) => (
          <section key={nivel.id} aria-labelledby={nivel.id}>
            <h2 id={nivel.id}>{nivel.nombre}</h2>
            <ul>
              {nivel.lecciones.map((l) => (
                <li key={l.id}>
                  <Renglon leccion={l} avance={progreso[l.id]} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>

      <footer>
        {aprendidas > 0 && <Borrar alBorrar={alBorrar} />}
        <p>
          Palabras revisadas con la <cite>Gramática Básica K’ichee’</cite> de James L. Mondloch (2020) y el{' '}
          <cite>Diccionario K’iche’-Español</cite> de la Iglesia Católica de Guatemala. La forma de decirlas cambia
          según la región.
        </p>
      </footer>
    </div>
  )
}

function Renglon({ leccion, avance }: { leccion: Leccion; avance?: Avance }) {
  const total = leccion.palabras.length
  const tejidas = palabrasTejidas(total, avance)
  return (
    <a className="renglon" href={`#/leccion/${leccion.id}`}>
      <Faja leccionId={leccion.id} total={total} tejidas={tejidas} />
      <span className="titulo">{leccion.titulo}</span>
      <span className="estado">
        {!avance
          ? `${total} palabras`
          : `${avance.completada ? 'Completada' : `${tejidas} de ${total} palabras`}, mejor puntaje ${avance.mejor}`}
      </span>
    </a>
  )
}

function Borrar({ alBorrar }: { alBorrar: () => void }) {
  const [confirmar, setConfirmar] = useState(false)
  if (!confirmar) {
    return (
      <button className="enlace" onClick={() => setConfirmar(true)}>
        Borrar mi avance
      </button>
    )
  }
  return (
    <div className="confirmar" role="group" aria-label="Confirmar borrado">
      <p>Se borra el avance de todas las lecciones en este navegador. No se puede recuperar.</p>
      <button className="boton peligro" onClick={alBorrar}>
        Borrar mi avance
      </button>
      <button className="boton" autoFocus onClick={() => setConfirmar(false)}>
        Conservarlo
      </button>
    </div>
  )
}
