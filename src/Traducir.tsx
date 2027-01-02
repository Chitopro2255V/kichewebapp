import { useMemo, useState, type FormEvent } from 'react'
import { escribir } from './curso'
import { Kiche } from './Kiche'
import { Lista } from './Lista'
import { traducir, type Traduccion } from './frases'

export function Traducir() {
  const [texto, setTexto] = useState('')
  const [buscado, setBuscado] = useState('')
  const resultado = useMemo(() => traducir(buscado), [buscado])
  const encontradas = resultado.palabras.filter((p) => p.entradas.length > 0)
  const faltan = resultado.palabras.filter((p) => p.entradas.length === 0).map((p) => p.buscada)

  const buscar = (e: FormEvent) => {
    e.preventDefault()
    setBuscado(texto.trim())
  }

  return (
    <div className="diccionario traducir">
      <header>
        <a className="enlace" href="#/">
          Ver lecciones
        </a>
        <h1>Traducir</h1>
        <form onSubmit={buscar}>
          <label htmlFor="frase">Escribe una frase corta en español</label>
          <input
            id="frase"
            type="search"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            autoComplete="off"
            enterKeyHint="search"
          />
          <button className="boton principal">Buscar</button>
        </form>
        <p role="status">{mensaje(buscado, resultado, encontradas.length)}</p>
      </header>

      <main>
        {resultado.frases.length > 0 && (
          <ul className="frases">
            {resultado.frases.map((f) => (
              <li key={f.kiche}>
                <Kiche>{f.kiche}</Kiche>
                <span>{escribir(f.espanol)}</span>
                <a href={`#/leccion/${f.leccion.id}`}>Lección: {f.leccion.titulo}</a>
              </li>
            ))}
          </ul>
        )}

        {encontradas.length > 0 && (
          <section aria-labelledby="palabras">
            <h2 id="palabras">Palabra por palabra</h2>
            <p className="nota">Juntarlas tal cual no siempre da una frase correcta.</p>
            {encontradas.map((p) => (
              <div key={p.buscada}>
                <h3>{p.buscada}</h3>
                <Lista palabras={p.entradas} />
              </div>
            ))}
          </section>
        )}
        {encontradas.length > 0 && faltan.length > 0 && (
          <p className="nota">No están en el diccionario: {faltan.join(', ')}.</p>
        )}
      </main>
    </div>
  )
}

function mensaje(buscado: string, { igual, frases }: Traduccion, palabras: number): string {
  if (!buscado) return 'Busca entre las frases y palabras de las lecciones. Si no tiene la tuya, te muestra las que se parecen.'
  if (igual) return frases.length > 1 ? 'Se puede decir de estas maneras:' : 'Así se dice:'
  if (frases.length > 0) return 'Esa frase no está en el sitio. Estas se parecen, pero no dicen lo mismo:'
  if (palabras > 0) return 'Esa frase no está en el sitio. Estas son sus palabras:'
  return `No hay nada para “${buscado}”. Prueba con otras palabras.`
}
