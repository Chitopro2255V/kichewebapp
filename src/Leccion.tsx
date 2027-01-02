import { Fragment } from 'react'
import { buscarLeccion, ejerciciosDe, type Leccion as Datos, type Tabla as DatosTabla } from './curso'
import { Faja } from './Faja'
import { Kiche, Mixto } from './Kiche'
import { Lista } from './Lista'
import { claveDe, practicasCompletas, type Progreso } from './progreso'

export function Leccion({ leccion, progreso }: { leccion: Datos; progreso: Progreso }) {
  const siguiente = leccion.practicas.find((p) => !progreso[claveDe(leccion, p)]?.completada)

  return (
    <div className="leccion">
      <header>
        <a className="enlace" href="#/">
          Ver lecciones
        </a>
        <Faja
          leccionId={leccion.id}
          total={leccion.practicas.length}
          tejidas={practicasCompletas(leccion, progreso)}
        />
        <h1>{leccion.titulo}</h1>
        <p className="subtitulo">
          <Kiche>{leccion.kiche}</Kiche>
        </p>
      </header>

      <main>
        <section className="explicacion" aria-label="Explicación">
          {leccion.explicacion.map((parrafo) => (
            <p key={parrafo}>
              <Mixto>{parrafo}</Mixto>
            </p>
          ))}
          {leccion.apoya.length > 0 && (
            <p>
              Si algo no te suena, repasa{' '}
              {leccion.apoya.map((id, i) => (
                <Fragment key={id}>
                  {i > 0 && ' y '}
                  <a href={`#/leccion/${id}`}>{buscarLeccion(id)?.titulo}</a>
                </Fragment>
              ))}
              .
            </p>
          )}
          {leccion.tablas.map((t) => (
            <Tabla key={t.titulo} tabla={t} />
          ))}
        </section>

        <section className="practicas" aria-labelledby="practicas">
          <h2 id="practicas">Prácticas</h2>
          <ol>
            {leccion.practicas.map((p) => {
              const avance = progreso[claveDe(leccion, p)]
              const total = ejerciciosDe(p).length
              return (
                <li key={p.id}>
                  <div className="practica">
                    <div>
                      <h3>{p.titulo}</h3>
                      <p>
                        {!avance
                          ? `${total} ejercicios`
                          : `${avance.completada ? 'Completa' : `Llegaste a ${avance.dominadas} de ${total}`}, mejor puntaje ${avance.mejor}`}
                      </p>
                    </div>
                    <a
                      className={`boton ${p === siguiente ? 'principal' : ''}`}
                      href={`#/leccion/${leccion.id}/${p.id}`}
                      aria-label={`${avance?.completada ? 'Repetir' : 'Practicar'}: ${p.titulo}`}
                    >
                      {avance?.completada ? 'Repetir' : 'Practicar'}
                    </a>
                  </div>
                  {p.palabras && (
                    <details>
                      <summary>Ver las {p.palabras.length} palabras</summary>
                      <Lista palabras={p.palabras} />
                    </details>
                  )}
                </li>
              )
            })}
          </ol>
        </section>
      </main>

      <footer>
        <p>
          Fuente: <Mixto>{leccion.fuente}</Mixto>.
        </p>
      </footer>
    </div>
  )
}

function Tabla({ tabla: { titulo, columnas, filas } }: { tabla: DatosTabla }) {
  return (
    <div className="tabla" role="region" aria-label={titulo} tabIndex={0}>
      <table>
        <caption>{titulo}</caption>
        <thead>
          <tr>
            {columnas.map((c, i) =>
              c ? (
                <th key={i} scope="col">
                  <Mixto>{c}</Mixto>
                </th>
              ) : (
                <td key={i} />
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {filas.map(([persona, ...celdas]) => (
            <tr key={persona}>
              <th scope="row">{persona}</th>
              {celdas.map((c, i) => (
                <td key={i}>
                  <Kiche>{c}</Kiche>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
