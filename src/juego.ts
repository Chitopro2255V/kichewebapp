import type { Leccion, Palabra } from './lecciones'

export const VIDAS = 3
export const PUNTOS_PRIMER_INTENTO = 10
export const PUNTOS_REPASO = 5
const OPCIONES = 4

export type Partida = {
  leccion: Leccion
  /** Palabras que faltan por dominar. La primera es la pregunta actual. */
  cola: Palabra[]
  opciones: string[]
  vidas: number
  puntos: number
  dominadas: string[]
  /** Palabras falladas o saltadas al menos una vez. */
  porRepasar: string[]
  fase: 'pregunta' | 'respuesta' | 'fin'
  elegida: string | null
  /** Puntos de la última respuesta. */
  ganados: number
  completada: boolean
}

type Azar = () => number

function mezclar<T>(lista: readonly T[], azar: Azar): T[] {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j]!, copia[i]!]
  }
  return copia
}

/** La correcta y 3 más: primero de la misma lección y, si no alcanzan, de las otras. */
function armarOpciones(actual: Palabra, leccion: Leccion, todas: readonly Palabra[], azar: Azar): string[] {
  const opciones = new Set([actual.kiche])
  for (const palabra of [...mezclar(leccion.palabras, azar), ...mezclar(todas, azar)]) {
    if (opciones.size === OPCIONES) break
    if (palabra.espanol !== actual.espanol) opciones.add(palabra.kiche)
  }
  return mezclar([...opciones], azar)
}

function preguntar(p: Partida, cola: Palabra[], todas: readonly Palabra[], azar: Azar): Partida {
  const opciones = armarOpciones(cola[0]!, p.leccion, todas, azar)
  return { ...p, cola, opciones, fase: 'pregunta', elegida: null, ganados: 0 }
}

const agregar = (lista: string[], x: string) => (lista.includes(x) ? lista : [...lista, x])
const alFinal = ([primera, ...resto]: Palabra[]) => [...resto, primera!]

export function nuevaPartida(leccion: Leccion, todas: readonly Palabra[], azar: Azar = Math.random): Partida {
  const inicio: Partida = {
    leccion,
    cola: [],
    opciones: [],
    vidas: VIDAS,
    puntos: 0,
    dominadas: [],
    porRepasar: [],
    fase: 'pregunta',
    elegida: null,
    ganados: 0,
    completada: false,
  }
  return preguntar(inicio, mezclar(leccion.palabras, azar), todas, azar)
}

export function responder(p: Partida, opcion: string): Partida {
  if (p.fase !== 'pregunta') return p
  const { kiche } = p.cola[0]!
  if (opcion !== kiche) {
    return { ...p, fase: 'respuesta', elegida: opcion, vidas: p.vidas - 1, porRepasar: agregar(p.porRepasar, kiche) }
  }
  const ganados = p.porRepasar.includes(kiche) ? PUNTOS_REPASO : PUNTOS_PRIMER_INTENTO
  return {
    ...p,
    fase: 'respuesta',
    elegida: opcion,
    ganados,
    puntos: p.puntos + ganados,
    dominadas: agregar(p.dominadas, kiche),
  }
}

export function siguiente(p: Partida, todas: readonly Palabra[], azar: Azar = Math.random): Partida {
  if (p.fase !== 'respuesta') return p
  if (p.vidas === 0) return { ...p, fase: 'fin' }
  const acerto = p.elegida === p.cola[0]!.kiche
  const cola = acerto ? p.cola.slice(1) : alFinal(p.cola)
  if (cola.length === 0) return { ...p, cola, fase: 'fin', completada: true }
  return preguntar(p, cola, todas, azar)
}

export function saltar(p: Partida, todas: readonly Palabra[], azar: Azar = Math.random): Partida {
  if (p.fase !== 'pregunta') return p
  const saltada = { ...p, porRepasar: agregar(p.porRepasar, p.cola[0]!.kiche) }
  return preguntar(saltada, alFinal(p.cola), todas, azar)
}
