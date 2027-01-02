import { lecciones, type Leccion, type Practica } from './curso'

const CLAVE = 'kiche:curso'

export type Avance = { completada: boolean; mejor: number; dominadas: number }
export type Intento = { puntos: number; dominadas: number; completada: boolean }
/** Un avance por práctica. Ver `claveDe`. */
export type Progreso = Record<string, Avance>

export const claveDe = (leccion: Leccion, practica: Practica) => `${leccion.id}/${practica.id}`

// Prácticas que pasaron a otra lección: quien ya las hizo conserva su avance.
const MUDADAS: Record<string, string> = {
  'sentidos/cuerpo': 'cuerpo/primeras',
  'sentidos/naturaleza': 'naturaleza/primeras',
}

// Si el navegador bloquea el almacenamiento, esta copia mantiene el avance hasta cerrar la página.
let memoria: Progreso | null = null

const esCantidad = (x: unknown) => typeof x === 'number' && x >= 0

function esAvance(x: unknown): x is Avance {
  if (typeof x !== 'object' || x === null) return false
  const { completada, mejor, dominadas } = x as Record<string, unknown>
  return typeof completada === 'boolean' && esCantidad(mejor) && esCantidad(dominadas)
}

function desdeNavegador(): Progreso {
  try {
    const datos: unknown = JSON.parse(localStorage.getItem(CLAVE) ?? '{}')
    if (typeof datos !== 'object' || datos === null) return {}
    return Object.fromEntries(
      Object.entries(datos)
        .filter(([, avance]) => esAvance(avance))
        .map(([clave, avance]) => [MUDADAS[clave] ?? clave, avance]),
    )
  } catch {
    return {}
  }
}

export function leer(): Progreso {
  return (memoria ??= desdeNavegador())
}

export function guardar(clave: string, intento: Intento): Progreso {
  const antes = leer()[clave]
  const avance: Avance = {
    completada: intento.completada || (antes?.completada ?? false),
    mejor: Math.max(intento.puntos, antes?.mejor ?? 0),
    dominadas: Math.max(intento.dominadas, antes?.dominadas ?? 0),
  }
  memoria = { ...leer(), [clave]: avance }
  try {
    localStorage.setItem(CLAVE, JSON.stringify(memoria))
  } catch {
    // Sin almacenamiento: queda en memoria.
  }
  return memoria
}

export function borrar(): Progreso {
  memoria = {}
  try {
    localStorage.removeItem(CLAVE)
  } catch {
    // Sin almacenamiento no hay nada que borrar.
  }
  return memoria
}

export type Paso = { leccion: Leccion; practica: Practica }
const pasos: Paso[] = lecciones.flatMap((leccion) => leccion.practicas.map((practica) => ({ leccion, practica })))

/** La primera práctica sin completar. Con `despuesDe`, busca de ahí en adelante y luego desde el principio. */
export function siguientePractica(progreso: Progreso, despuesDe?: string): Paso | undefined {
  const desde = pasos.findIndex((p) => claveDe(p.leccion, p.practica) === despuesDe) + 1
  return [...pasos.slice(desde), ...pasos.slice(0, desde)].find(
    (p) => !progreso[claveDe(p.leccion, p.practica)]?.completada,
  )
}

export const practicasCompletas = (leccion: Leccion, progreso: Progreso) =>
  leccion.practicas.filter((p) => progreso[claveDe(leccion, p)]?.completada).length
