import { useDeferredValue, useMemo, useState } from 'react'
import { buscar, diccionario } from './buscar'
import { Lista } from './Lista'

export function Diccionario() {
  const [texto, setTexto] = useState('')
  // La lista completa es larga: que escribir no se trabe mientras se actualiza.
  const buscado = useDeferredValue(texto)
  const encontradas = useMemo(() => buscar(buscado), [buscado])
  const cuantas = encontradas.length.toLocaleString('es-GT')

  return (
    <div className="diccionario">
      <header>
        <a className="enlace" href="#/">
          Ver lecciones
        </a>
        <h1>Diccionario</h1>
        <label htmlFor="buscar">Busca en k’iche’ o en español</label>
        <input
          id="buscar"
          type="search"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="search"
        />
        <p role="status">
          {encontradas === diccionario
            ? `${cuantas} entradas`
            : encontradas.length === 0
              ? `No hay nada para “${buscado.trim()}”. Prueba con menos letras o en el otro idioma.`
              : encontradas.length === 1
                ? '1 resultado'
                : `${cuantas} resultados`}
        </p>
      </header>
      <main>
        <Lista palabras={encontradas} />
      </main>
    </div>
  )
}
