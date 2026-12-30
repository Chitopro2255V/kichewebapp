import { respuestaDe, type Ejercicio } from './curso'

export const VIDAS = 3
export const PUNTOS_PRIMER_INTENTO = 10
export const PUNTOS_REPASO = 5
const OPCIONES = 4

export type Partida = {
  ejercicios: Ejercicio[]
  /** Ejercicios que faltan por dominar. El primero es la pregunta actual. */
  cola: Ejercicio[]
  /** Las 4 opciones o, si hay que ordenar una frase, sus palabras revueltas. */
  opciones: string[]
  /** Cambia con cada pregunta, también cuando se repite el mismo ejercicio. */
  turno: number
  vidas: number
  puntos: number
  dominadas: number[]
  /** Ejercicios fallados o saltados al menos una vez. */
  porRepasar: number[]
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

const alFinal = <T>([primero, ...resto]: T[]) => [...resto, primero!]
const agregar = (lista: number[], x: number) => (lista.includes(x) ? lista : [...lista, x])

function armarOpciones(actual: Ejercicio, ejercicios: readonly Ejercicio[], azar: Azar): string[] {
  if (actual.tipo === 'forma') return mezclar([actual.respuesta, ...actual.otras], azar)
  if (actual.tipo === 'frase') {
    const fichas = mezclar(actual.kiche.split(' '), azar)
    return fichas.join(' ') === actual.kiche ? alFinal(fichas) : fichas
  }
  const otras = ejercicios.filter((e) => e.tipo === 'palabra' && e.id !== actual.id).map(respuestaDe)
  return mezclar([actual.kiche, ...mezclar(otras, azar).slice(0, OPCIONES - 1)], azar)
}

function preguntar(p: Partida, cola: Ejercicio[], azar: Azar): Partida {
  const opciones = armarOpciones(cola[0]!, p.ejercicios, azar)
  return { ...p, cola, opciones, turno: p.turno + 1, fase: 'pregunta', elegida: null, ganados: 0 }
}

export function nuevaPartida(ejercicios: Ejercicio[], azar: Azar = Math.random): Partida {
  const inicio: Partida = {
    ejercicios,
    cola: [],
    opciones: [],
    turno: 0,
    vidas: VIDAS,
    puntos: 0,
    dominadas: [],
    porRepasar: [],
    fase: 'pregunta',
    elegida: null,
    ganados: 0,
    completada: false,
  }
  return preguntar(inicio, mezclar(ejercicios, azar), azar)
}

export function responder(p: Partida, respuesta: string): Partida {
  if (p.fase !== 'pregunta') return p
  const actual = p.cola[0]!
  if (respuesta !== respuestaDe(actual)) {
    const porRepasar = agregar(p.porRepasar, actual.id)
    return { ...p, fase: 'respuesta', elegida: respuesta, vidas: p.vidas - 1, porRepasar }
  }
  const ganados = p.porRepasar.includes(actual.id) ? PUNTOS_REPASO : PUNTOS_PRIMER_INTENTO
  return {
    ...p,
    fase: 'respuesta',
    elegida: respuesta,
    ganados,
    puntos: p.puntos + ganados,
    dominadas: agregar(p.dominadas, actual.id),
  }
}

export function siguiente(p: Partida, azar: Azar = Math.random): Partida {
  if (p.fase !== 'respuesta') return p
  if (p.vidas === 0) return { ...p, fase: 'fin' }
  const acerto = p.elegida === respuestaDe(p.cola[0]!)
  const cola = acerto ? p.cola.slice(1) : alFinal(p.cola)
  if (cola.length === 0) return { ...p, cola, fase: 'fin', completada: true }
  return preguntar(p, cola, azar)
}

export function saltar(p: Partida, azar: Azar = Math.random): Partida {
  if (p.fase !== 'pregunta') return p
  const saltada = { ...p, porRepasar: agregar(p.porRepasar, p.cola[0]!.id) }
  return preguntar(saltada, alFinal(p.cola), azar)
}
