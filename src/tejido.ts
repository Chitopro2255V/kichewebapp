/** Tamaño de un módulo del tejido, en hilos. */
export const ANCHO = 13
export const ALTO = 11

export type Celda = { x: number; y: number; ancho: number; color: 1 | 2 }
export type Hilos = { fondo: string; uno: string; dos: string }

// "1" y "2" son los colores de hilo; "." es el fondo.
const DIBUJOS = {
  sol: [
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
  persona: [
    '.....222.....',
    '.....222.....',
    '......1......',
    '11.1111111.11',
    '.111.111.111.',
    '.....111.....',
    '....11111....',
    '...1121211...',
    '..111111111..',
    '....2...2....',
    '...22...22...',
  ],
  arbol: [
    '......1......',
    '....11111....',
    '...1121211...',
    '..111111111..',
    '.11211211211.',
    '.11111111111.',
    '..112111211..',
    '......2......',
    '......2......',
    '.....222.....',
    '...2222222...',
  ],
  casa: [
    '......1......',
    '.....111.....',
    '....11111....',
    '...1111111...',
    '..111111111..',
    '.11111111111.',
    '1111111111111',
    '..222222222..',
    '..222...222..',
    '..222...222..',
    '..222...222..',
  ],
  animal: [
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
  pareja: [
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
  rombos: [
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
  pajaro: [
    '.............',
    '...111.......',
    '..11211......',
    '2211111.....1',
    '..111111...11',
    '...1122111111',
    '...112222111.',
    '....1111111..',
    '.....11111...',
    '......2.2....',
    '.....22.22...',
  ],
  cerros: [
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
  zigzag: [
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
  luna: [
    '....1111.....',
    '..1111.......',
    '.1111.....2..',
    '.111.....222.',
    '1111......2..',
    '1111.........',
    '1111.........',
    '.111.......1.',
    '.1111.....11.',
    '..1111111111.',
    '....111111...',
  ],
  corazon: [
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
  milpa: [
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
  ojo: [
    '......1......',
    '..1...1...1..',
    '....11111....',
    '..111111111..',
    '.11..222..11.',
    '11..22.22..11',
    '.11..222..11.',
    '..111111111..',
    '....11111....',
    '..1...1...1..',
    '......1......',
  ],
  mano: [
    '.....1.1.....',
    '...1.1.1.1...',
    '...1.1.1.1...',
    '...1.1.1.1...',
    '.1.1111111...',
    '.1.1122211...',
    '.11122222....',
    '..1112221....',
    '...1111111...',
    '....22222....',
    '....22222....',
  ],
  mariposa: [
    '....2...2....',
    '.11..2.2..11.',
    '11111.2.11111',
    '1122112112211',
    '1122112112211',
    '.11111211111.',
    '...1112111...',
    '..122121221..',
    '..122121221..',
    '...11.2.11...',
    '.............',
  ],
  mazorca: [
    '......2......',
    '.....212.....',
    '....21212....',
    '....12121....',
    '....21212....',
    '.1..12121..1.',
    '.11.21212.11.',
    '.111.121.111.',
    '..111.2.111..',
    '...1111111...',
    '.....111.....',
  ],
  guipil: [
    '...111.111...',
    '.11111.11111.',
    '1111122211111',
    '1221112111221',
    '1111111111111',
    '...1111111...',
    '...1212121...',
    '...1111111...',
    '...1122211...',
    '...1111111...',
    '...2121212...',
  ],
  volcan: [
    '.......22....',
    '.....222.....',
    '......2......',
    '.............',
    '.....1.1.....',
    '....11211....',
    '....12221....',
    '...1112111...',
    '..111121111..',
    '.11111111111.',
    '1111111111111',
  ],
  glifo: [
    '..111111111..',
    '.11.......11.',
    '11..22.22..11',
    '1...22.22...1',
    '1...........1',
    '1.....2.....1',
    '1...........1',
    '11..22222..11',
    '.11..222..11.',
    '..111111111..',
    '...1..1..1...',
  ],
  flechas: [
    '.1.....2.....',
    '.11....22....',
    '.111...222...',
    '.1111..2222..',
    '.11111.22222.',
    '.111111222222',
    '.11111.22222.',
    '.1111..2222..',
    '.111...222...',
    '.11....22....',
    '.1.....2.....',
  ],
} satisfies Record<string, string[]>

const HILOS = {
  sol: { fondo: '#B3264F', uno: '#F2B632', dos: '#F3F1EA' },
  noche: { fondo: '#5B35A8', uno: '#F3F1EA', dos: '#F2B632' },
  maiz: { fondo: '#F2B632', uno: '#B3264F', dos: '#5B35A8' },
  lago: { fondo: '#2F48B0', uno: '#F3F1EA', dos: '#F0567A' },
  fiesta: { fondo: '#8C2A8F', uno: '#F2B632', dos: '#F3F1EA' },
  milpa: { fondo: '#B3264F', uno: '#F3F1EA', dos: '#F2B632' },
  algodon: { fondo: '#F3F1EA', uno: '#2F48B0', dos: '#F0567A' },
  tarde: { fondo: '#5B35A8', uno: '#F0567A', dos: '#F2B632' },
  corazon: { fondo: '#2F48B0', uno: '#F0567A', dos: '#F2B632' },
} satisfies Record<string, Hilos>

type Tela = { dibujo: keyof typeof DIBUJOS | 'numerales'; hilos: keyof typeof HILOS }

const TELAS: Record<string, Tela> = {
  saludos: { dibujo: 'sol', hilos: 'sol' },
  'quien-eres': { dibujo: 'persona', hilos: 'lago' },
  'como-estan': { dibujo: 'arbol', hilos: 'noche' },
  posesivos: { dibujo: 'casa', hilos: 'maiz' },
  'estar-y-tener': { dibujo: 'animal', hilos: 'corazon' },
  familia: { dibujo: 'pareja', hilos: 'fiesta' },
  adjetivos: { dibujo: 'rombos', hilos: 'maiz' },
  numeros: { dibujo: 'numerales', hilos: 'noche' },
  'uno-y-muchos': { dibujo: 'pajaro', hilos: 'fiesta' },
  preguntas: { dibujo: 'cerros', hilos: 'tarde' },
  'verbos-hoy': { dibujo: 'zigzag', hilos: 'algodon' },
  'ayer-y-manana': { dibujo: 'luna', hilos: 'noche' },
  'estar-haciendo': { dibujo: 'corazon', hilos: 'corazon' },
  'verbos-con-objeto': { dibujo: 'milpa', hilos: 'milpa' },
  sentidos: { dibujo: 'ojo', hilos: 'fiesta' },
  particulas: { dibujo: 'flechas', hilos: 'lago' },
  cuerpo: { dibujo: 'mano', hilos: 'tarde' },
  animales: { dibujo: 'mariposa', hilos: 'algodon' },
  comida: { dibujo: 'mazorca', hilos: 'noche' },
  'casa-y-ropa': { dibujo: 'guipil', hilos: 'lago' },
  naturaleza: { dibujo: 'volcan', hilos: 'maiz' },
  calendario: { dibujo: 'glifo', hilos: 'milpa' },
}
// Para una lección nueva que todavía no tiene su propio dibujo.
const TELA_LIBRE: Tela = { dibujo: 'rombos', hilos: 'maiz' }

const telaDe = (leccionId: string) => TELAS[leccionId] ?? TELA_LIBRE

export const tieneTela = (leccionId: string) => leccionId in TELAS

export const hilos = (leccionId: string): Hilos => HILOS[telaDe(leccionId).hilos]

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

export function celdas(leccionId: string, modulo: number): Celda[] {
  const { dibujo } = telaDe(leccionId)
  return dibujo === 'numerales' ? numeral((modulo % 19) + 1) : desdeDibujo(DIBUJOS[dibujo])
}

/** Una faja mide unos 10 módulos: con pocos tramos, cada uno teje más. */
export const modulosPorTramo = (total: number) => Math.max(1, Math.round(10 / total))
