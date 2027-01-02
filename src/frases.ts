import { diccionario, llano, significados } from './buscar'
import { completo, ejerciciosDe, lecciones, type Leccion, type Palabra } from './curso'

export type Frase = Palabra & { leccion: Leccion }
export type Traduccion = {
  /** Si `frases` dice justo lo que se buscó; si no, son parecidas. */
  igual: boolean
  frases: Frase[]
  palabras: { buscada: string; entradas: Palabra[] }[]
}

const MAXIMO = 5
/** De 0 a 1: cuánto se tiene que parecer una frase para mostrarla. */
const PARECIDO = 0.25

// Palabras que están en casi cualquier frase: solas no dicen que dos frases se parezcan.
const VACIAS = new Set(
  'el la los las lo un una unos unas de del al a en y e o que se me te le les nos es son su esta está estan están mi mis tu tus sus no si con por para muy hace hay'.split(' '),
)
// Para decir quién eres, el k'iche' no usa un verbo.
const SER = new Set(['soy', 'eres', 'somos'])

/** Verbos que no salen quitando la terminación. Tener y haber se dicen con la misma palabra. */
const IRREGULARES: Record<string, string> = Object.fromEntries(
  Object.entries({
    ir: 'voy vas va vamos van fui fue fuimos fueron',
    haber: 'tengo tienes tiene tenemos tienen tenia tuve',
    estar: 'estoy estas estamos',
    hacer: 'hago hice hizo',
    decir: 'digo dices dice dicen dijo',
    dar: 'doy da dan dio',
    venir: 'vengo viene vienen vino',
    poder: 'pude pudo',
    saber: 'se',
  }).flatMap(([verbo, formas]) => formas.split(' ').map((forma) => [forma, verbo])),
)
const TERMINACIONES = 'o a as an e es en amos emos imos aste iste aron ieron io ando iendo aba ia'.split(' ')

/** "quiero" puede venir de querer: quita la terminación y deshace ie y ue. */
function infinitivos(palabra: string): string[] {
  const bases = TERMINACIONES.filter((fin) => palabra.endsWith(fin))
    .map((fin) => palabra.slice(0, -fin.length))
    .filter((base) => base.length > 1)
    .flatMap((base) => [
      base,
      base.replace(/ie(?=[^ie]+$)/, 'e'),
      base.replace(/ue(?=[^ue]+$)/, 'o'),
      base.replace(/ue(?=[^ue]+$)/, 'u'),
    ])
  return bases.flatMap((base) => ['ar', 'er', 'ir', 'arse', 'erse', 'irse'].map((fin) => base + fin))
}

const separar = (texto: string) => [...new Set(texto.normalize('NFC').toLowerCase().match(/[\p{L}\p{N}]+/gu))]
/** "perros" y "perro", o "bonita" y "bonito", cuentan como la misma palabra. */
function raiz(palabra: string): string {
  const llana = llano(palabra)
  return llana.length > 3 ? llana.replace(/(es|s)$/, '').replace(/[aoe]$/, '') : llana
}

const frases = lecciones.flatMap((leccion) =>
  leccion.practicas.flatMap(ejerciciosDe).map((e) => ({
    frase: { kiche: completo(e), espanol: e.espanol, leccion },
    exactas: e.tipo === 'palabra' ? significados(e.espanol) : [llano(e.espanol)],
    raices: new Set(separar(e.espanol).map(raiz)),
  })),
)

const veces = new Map<string, number>()
for (const { raices } of frases) for (const r of raices) veces.set(r, (veces.get(r) ?? 0) + 1)
/** Una palabra rara, como "mercado", pesa más que una común, como "mi". */
const peso = (r: string) => Math.log((frases.length + 1) / (veces.get(r) ?? 1))
const sumar = (raices: Iterable<string>) => [...raices].reduce((suma, r) => suma + peso(r), 0)

const sinRepetir = (lista: Frase[]) => lista.filter((f, i) => lista.findIndex((g) => g.kiche === f.kiche) === i)

function parecidas(palabras: string[]): Frase[] {
  const buscadas = new Set(palabras.map(raiz))
  const conPeso = new Set(palabras.filter((p) => !VACIAS.has(p)).map(raiz))
  const notas = frases
    .filter(({ raices }) => raices.size > 1 && [...conPeso].some((r) => raices.has(r)))
    .map(({ frase, raices }) => {
      const comunes = [...buscadas].filter((r) => raices.has(r))
      return { frase, nota: sumar(comunes) / sumar(new Set([...buscadas, ...raices])) }
    })
    .filter(({ nota }) => nota >= PARECIDO)
    .toSorted((a, b) => b.nota - a.nota)
  return sinRepetir(notas.map(({ frase }) => frase)).slice(0, MAXIMO)
}

function enDiccionario(palabra: string): Palabra[] {
  const llana = llano(palabra)
  const singular = [llana.replace(/s$/, ''), llana.replace(/es$/, '')]
  const formas = [
    IRREGULARES[llana] ?? llana,
    ...singular,
    ...infinitivos(llana),
    ...singular.map((s) => s.replace(/a$/, 'o')),
  ]
  const busquedas = [
    ...formas.map((forma) => (significado: string) => significado === forma),
    // "hambre" solo está en "tener hambre".
    (significado: string) => significado.split(' ').includes(llana),
  ]
  for (const sirve of busquedas) {
    const entradas = diccionario.filter((e) => significados(e.espanol).some(sirve))
    // "mamá" y "mama" no son lo mismo: si alguna tiene la tilde igual, esa es.
    const conTilde = entradas.filter((e) => separar(e.espanol).includes(palabra))
    const elegidas = conTilde.length > 0 ? conTilde : entradas
    const nombres = elegidas.map((e) => significados(e.kiche)[0])
    if (elegidas.length > 0) return elegidas.filter((_, i) => nombres.indexOf(nombres[i]) === i).slice(0, 3)
  }
  return []
}

/** Busca una frase en español entre las del sitio. No inventa: si no está, da las parecidas y sus palabras. */
export function traducir(texto: string): Traduccion {
  const buscada = llano(texto)
  const iguales = sinRepetir(frases.filter((f) => buscada && f.exactas.includes(buscada)).map((f) => f.frase))
  if (iguales.length > 0) return { igual: true, frases: iguales, palabras: [] }

  const palabras = separar(texto)
  return {
    igual: false,
    frases: parecidas(palabras),
    palabras: palabras
      .filter((p) => !VACIAS.has(p) && !SER.has(p))
      .map((p) => ({ buscada: p, entradas: enDiccionario(p) })),
  }
}
