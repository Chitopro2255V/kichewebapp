import type { Leccion } from './lecciones'

const CLAVE = 'kiche:progreso'

export type Avance = { completada: boolean; mejor: number; dominadas: number }
export type Intento = { puntos: number; dominadas: number; completada: boolean }
export type Progreso = Record<number, Avance>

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
    return Object.fromEntries(Object.entries(datos).filter(([, avance]) => esAvance(avance)))
  } catch {
    return {}
  }
}

export function leer(): Progreso {
  return (memoria ??= desdeNavegador())
}

export function guardar(leccionId: number, intento: Intento): Progreso {
  const antes = leer()[leccionId]
  const avance: Avance = {
    completada: intento.completada || (antes?.completada ?? false),
    mejor: Math.max(intento.puntos, antes?.mejor ?? 0),
    dominadas: Math.max(intento.dominadas, antes?.dominadas ?? 0),
  }
  memoria = { ...leer(), [leccionId]: avance }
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

export function siguienteLeccion(lecciones: readonly Leccion[], progreso: Progreso): Leccion | undefined {
  return lecciones.find((l) => !progreso[l.id]?.completada)
}
