import datos from './lecciones.json'

export type Palabra = { kiche: string; espanol: string; fuente: string }
export type Leccion = { id: number; titulo: string; palabras: Palabra[] }
export type Nivel = { id: string; nombre: string; lecciones: Leccion[] }

export const niveles: Nivel[] = datos
export const lecciones: Leccion[] = niveles.flatMap((n) => n.lecciones)
export const todasLasPalabras: Palabra[] = lecciones.flatMap((l) => l.palabras)

export function buscarLeccion(id: number): Leccion | undefined {
  return lecciones.find((l) => l.id === id)
}

/** En el JSON se usa el apóstrofo del teclado; en pantalla, el tipográfico. */
export function escribir(texto: string): string {
  return texto.replaceAll("'", '’')
}
