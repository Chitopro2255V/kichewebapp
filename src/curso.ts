export type Palabra = { kiche: string; espanol: string }
export type Forma = {
  /** La frase en k'iche', con ___ donde va la respuesta. */
  frase: string
  respuesta: string
  otras: string[]
  espanol: string
  /** Persona y verbo que se piden, por ejemplo "yo, llegar". */
  pista?: string
}
export type Practica = { id: string; titulo: string; palabras?: Palabra[]; frases?: Palabra[]; formas?: Forma[] }
/** La primera celda de cada fila está en español; las demás, en k'iche'. */
export type Tabla = { titulo: string; columnas: string[]; filas: string[][] }
export type Leccion = {
  id: string
  /** 1, 2 o 3: el lugar de su nombre en NIVELES. */
  nivel: number
  titulo: string
  kiche: string
  /** Lo que va entre *asteriscos* está en k'iche'. */
  fuente: string
  /** Los ids de una o dos lecciones anteriores que conviene repasar. */
  apoya: string[]
  /** Párrafos en español. Lo que va entre *asteriscos* está en k'iche'. */
  explicacion: string[]
  tablas: Tabla[]
  practicas: Practica[]
}
export type Nivel = { nombre: string; lecciones: Leccion[] }
export type Ejercicio = { id: number } & (
  | ({ tipo: 'palabra' } & Palabra)
  | ({ tipo: 'frase' } & Palabra)
  | ({ tipo: 'forma' } & Forma)
)

// Un archivo por lección. El número con que empieza el nombre da el orden.
const archivos = import.meta.glob<Leccion>('./curso/*.json', { eager: true, import: 'default' })

export const lecciones: Leccion[] = Object.keys(archivos)
  .toSorted()
  .map((ruta) => archivos[ruta]!)

const NIVELES = ['Presentarte', 'Describir', 'Contar lo que haces']

export const niveles: Nivel[] = NIVELES.map((nombre, i) => ({
  nombre: `Nivel ${i + 1}: ${nombre}`,
  lecciones: lecciones.filter((l) => l.nivel === i + 1),
}))

export const buscarLeccion = (id: string | undefined) => lecciones.find((l) => l.id === id)

export const buscarPractica = (leccion: Leccion, id: string | undefined) => leccion.practicas.find((p) => p.id === id)

export function ejerciciosDe({ palabras = [], frases = [], formas = [] }: Practica): Ejercicio[] {
  const lista = [
    ...palabras.map((p) => ({ tipo: 'palabra' as const, ...p })),
    ...frases.map((f) => ({ tipo: 'frase' as const, ...f })),
    ...formas.map((f) => ({ tipo: 'forma' as const, ...f })),
  ]
  return lista.map((e, id) => ({ id, ...e }))
}

export const respuestaDe = (e: Ejercicio) => (e.tipo === 'forma' ? e.respuesta : e.kiche)

/** La frase o palabra completa en k'iche', ya sin hueco. */
export const completo = (e: Ejercicio) => (e.tipo === 'forma' ? e.frase.replace('___', e.respuesta) : e.kiche)

/** En los datos se usa el apóstrofo del teclado; en pantalla, el tipográfico. */
export const escribir = (texto: string) => texto.replaceAll("'", '’')
