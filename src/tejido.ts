import type { Avance } from './progreso'

/** Tamaño de un módulo del tejido, en hilos. */
export const ANCHO = 13
export const ALTO = 11

export type Celda = { x: number; y: number; ancho: number; color: 1 | 2 }
export type Hilos = { fondo: string; uno: string; dos: string }

const NUMEROS = 2

// Un dibujo por lección. "1" y "2" son los colores de hilo; "." es el fondo.
const DIBUJOS: Record<number, string[]> = {
  // Saludos: el sol
  1: [
    '......1......',
    '..1...1...1..',
    '...1.....1...',
    '.....222.....',
    '....22222....',
    '.11.22122.11.',
    '....22222....',
    '.....222.....',
    '...1.....1...',
    '..1...1...1..',
    '......1......',
  ],
  // Colores: rombos encadenados
  3: [
    '......1......',
    '.....111.....',
    '....11211....',
    '...1122211...',
    '..112212211..',
    '.11221112211.',
    '..112212211..',
    '...1122211...',
    '....11211....',
    '.....111.....',
    '......1......',
  ],
  // Animales
  4: [
    '.............',
    '.11..........',
    '1111.......1.',
    '.2211......1.',
    '..1111111111.',
    '..1121121121.',
    '..1111111111.',
    '..1111111111.',
    '..11.....11..',
    '..11.....11..',
    '..22.....22..',
  ],
  // Familia: dos personas de la mano
  5: [
    '..11.....11..',
    '..11.....11..',
    '.............',
    '.2222...2222.',
    '222222.222222',
    '2.22.222.22.2',
    '..22.....22..',
    '.1111....22..',
    '.1111...1111.',
    '111111..1..1.',
    '.1..1..11..11',
  ],
  // Comida: la milpa
  6: [
    '......2......',
    '.....222.....',
    '.1...222...1.',
    '..1..222..1..',
    '..11.222.11..',
    '...11.1.11...',
    '1....111....1',
    '.11...1...11.',
    '..111.1.111..',
    '....11111....',
    '......1......',
  ],
  // Verbos: el zigzag, movimiento
  7: [
    '1...........1',
    '11.........11',
    '.11.......11.',
    '2.11.....11.2',
    '22.11...11.22',
    '.22.11.11.22.',
    '..22.111.22..',
    '...22.1.22...',
    '....22.22....',
    '.....222.....',
    '......2......',
  ],
  // Naturaleza: los cerros
  8: [
    '......2......',
    '.....222.....',
    '......2......',
    '.............',
    '......1......',
    '.....111.....',
    '....11111....',
    '...1112111...',
    '..111222111..',
    '.11122222111.',
    '1112222222111',
  ],
  // Emociones: el corazón
  9: [
    '.............',
    '..111...111..',
    '.11111.11111.',
    '1112111112111',
    '1122211122211',
    '1112222222111',
    '.11122222111.',
    '..111222111..',
    '...1112111...',
    '....11111....',
    '......1......',
  ],
}
const DIBUJO_LIBRE = DIBUJOS[3]!

const COLORES: Record<number, Hilos> = {
  1: { fondo: '#B3264F', uno: '#F2B632', dos: '#F3F1EA' },
  2: { fondo: '#5B35A8', uno: '#F3F1EA', dos: '#F2B632' },
  3: { fondo: '#F2B632', uno: '#B3264F', dos: '#5B35A8' },
  4: { fondo: '#2F48B0', uno: '#F3F1EA', dos: '#F0567A' },
  5: { fondo: '#8C2A8F', uno: '#F2B632', dos: '#F3F1EA' },
  6: { fondo: '#B3264F', uno: '#F3F1EA', dos: '#F2B632' },
  7: { fondo: '#F3F1EA', uno: '#2F48B0', dos: '#F0567A' },
  8: { fondo: '#5B35A8', uno: '#F0567A', dos: '#F2B632' },
  9: { fondo: '#2F48B0', uno: '#F0567A', dos: '#F2B632' },
}

export function hilos(leccionId: number): Hilos {
  return COLORES[leccionId] ?? COLORES[((leccionId - 1) % 9) + 1] ?? COLORES[1]!
}

function desdeDibujo(filas: string[]): Celda[] {
  return filas.flatMap((fila, y) =>
    [...fila.matchAll(/1+|2+/g)].map((tramo) => ({
      x: tramo.index,
      y,
      ancho: tramo[0].length,
      color: tramo[0][0] === '1' ? (1 as const) : (2 as const),
    })),
  )
}

/** Numeral maya: puntos de uno arriba de barras de cinco. */
function numeral(n: number): Celda[] {
  const barras = Math.floor(n / 5)
  const puntos = n % 5
  const renglones = barras + (puntos > 0 ? 1 : 0)
  const celdas: Celda[] = []
  let y = Math.floor((ALTO - (renglones * 3 - 1)) / 2)
  if (puntos > 0) {
    const x0 = Math.floor((ANCHO - (puntos * 3 - 1)) / 2)
    for (let i = 0; i < puntos; i++) {
      for (const dy of [0, 1]) celdas.push({ x: x0 + i * 3, y: y + dy, ancho: 2, color: 2 })
    }
    y += 3
  }
  for (let i = 0; i < barras; i++, y += 3) {
    for (const dy of [0, 1]) celdas.push({ x: 1, y: y + dy, ancho: 11, color: 1 })
  }
  return celdas
}

export function celdas(leccionId: number, palabra: number): Celda[] {
  if (leccionId === NUMEROS && palabra < 19) return numeral(palabra + 1)
  return desdeDibujo(DIBUJOS[leccionId] ?? DIBUJO_LIBRE)
}

/** Una faja mide unos 10 módulos, así que en lecciones cortas cada palabra teje más. */
export function modulosPorPalabra(total: number): number {
  return Math.max(1, Math.round(10 / total))
}

export function palabrasTejidas(total: number, avance?: Avance): number {
  if (!avance) return 0
  return avance.completada ? total : Math.min(avance.dominadas, total)
}
