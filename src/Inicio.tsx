import { useState } from 'react'
import { diccionario } from './buscar'
import { lecciones, niveles, type Leccion } from './curso'
import { Faja } from './Faja'
import { Kiche } from './Kiche'
import { practicasCompletas, siguientePractica, type Progreso } from './progreso'
import { saludoDeLaHora } from './saludo'

type Props = { progreso: Progreso; alBorrar: () => void }

const total = lecciones.reduce((n, l) => n + l.practicas.length, 0)

export function Inicio({ progreso, alBorrar }: Props) {
  const saludo = saludoDeLaHora(new Date().getHours())
  const completas = lecciones.reduce((n, l) => n + practicasCompletas(l, progreso), 0)
  const siguiente = siguientePractica(progreso)
  const empezo = Object.keys(progreso).length > 0

  return (
    <div className="inicio">
      <header className="portada">
        <h1>Aprende k’iche’</h1>
        <p className="saludo">
          <Kiche>{saludo.kiche}</Kiche>
          <span className="traduccion">{saludo.espanol}</span>
        </p>
        <p className="resumen">
          {completas === 0
            ? `${lecciones.length} lecciones con prácticas cortas. Cada práctica que completas teje un tramo de la faja.`
            : siguiente
              ? `Llevas ${completas} de ${total} prácticas.`
              : `Completaste las ${total} prácticas. Repite una lección para que no se te olvide.`}
        </p>
        <nav className="acciones" aria-label="Principal">
          {siguiente && (
            <a className="boton principal" href={`#/leccion/${siguiente.leccion.id}`}>
              {empezo ? 'Continuar' : 'Empezar'}: {siguiente.leccion.titulo}
            </a>
          )}
          <a className="boton" href="#/diccionario">
            Abrir el diccionario
          </a>
          <a className="boton" href="#/traducir">
            Traducir una frase
          </a>
        </nav>
      </header>

      <main>
        {niveles.map((nivel) => (
          <section key={nivel.nombre} aria-label={nivel.nombre}>
            <h2>{nivel.nombre}</h2>
            <ul>
              {nivel.lecciones.map((l) => (
                <li key={l.id}>
                  <Renglon leccion={l} completas={practicasCompletas(l, progreso)} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>

      <footer>
        {empezo && <Borrar alBorrar={alBorrar} />}
        <h2>Fuentes</h2>
        <ul>
          <li>
            <Kiche>Reta'maxik le K'iche' Mayab' Ch'ab'al</Kiche>, curso del Centro de Aprendizaje de Lenguas de la
            Universidad de San Carlos de Guatemala (CALUSAC): lecciones y glosarios.
          </li>
          <li>
            <a href="https://almg.org.gt/wp-content/uploads/2026/09/Vocabulario-Kiche.pdf">Vocabulario K’iche’</a>, de
            la Comunidad Lingüística K’iche’ de la Academia de Lenguas Mayas de Guatemala (ALMG), tercera edición,
            2010.
          </li>
          <li>Partículas y Guía de pronombres, documentos de la Universidad de San Carlos de Guatemala (USAC).</li>
        </ul>
        <p>
          De ahí salen las lecciones y las {diccionario.length.toLocaleString('es-GT')} entradas del diccionario. El
          material completo es de sus autores.
        </p>
        <p>
          Las traducciones de las frases del curso todavía no las revisa una persona que hable k’iche’. La forma de
          decir las cosas cambia según la región.
        </p>
        <p className="credito">
          Desarrollado por <a href="https://github.com/Chitopro2255V">Mario Echeverría</a>
        </p>
      </footer>
    </div>
  )
}

function Renglon({ leccion, completas }: { leccion: Leccion; completas: number }) {
  const total = leccion.practicas.length
  return (
    <a className="renglon" href={`#/leccion/${leccion.id}`}>
      <Faja leccionId={leccion.id} total={total} tejidas={completas} />
      <span className="titulo">{leccion.titulo}</span>
      <span className="estado">
        {completas === 0 ? `${total} prácticas` : completas === total ? 'Completa' : `${completas} de ${total} prácticas`}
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
