import datos from './diccionario.json'
import type { Palabra } from './curso'

export const diccionario: Palabra[] = datos

/** Sin mayúsculas, acentos ni signos, y con un solo tipo de apóstrofo. */
export const llano = (texto: string) =>
  texto
    .toLowerCase()
    .replace(/[’‘ʼ´`]/g, "'")
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}' ]/gu, ' ')
    .replace(/ +/g, ' ')
    .trim()
const sinApostrofo = (texto: string) => texto.replaceAll("'", '').trim()

/** "Piedra de moler; muelas" tiene dos significados. Lo que va entre paréntesis es una aclaración. */
export const significados = (texto: string) => texto.replace(/\(.*?\)/g, '').split(/[;,]| - /).map(llano)

const indice = diccionario.map((entrada) => {
  const exactos = [...significados(entrada.kiche), ...significados(entrada.espanol)]
  return {
    entrada,
    exactos,
    exactosSin: exactos.map(sinApostrofo),
    // El espacio inicial permite encontrar dónde empieza cada palabra.
    texto: ` ${sinApostrofo(llano(entrada.kiche))} ${llano(entrada.espanol)}`,
  }
})

/** Busca en los dos idiomas: primero lo exacto, luego lo que empieza igual, luego lo que lo contiene. */
export function buscar(texto: string): Palabra[] {
  if (!texto.trim()) return diccionario
  const con = llano(texto)
  const sin = sinApostrofo(con)
  if (!sin) return []
  const niveles: Palabra[][] = [[], [], [], [], []]
  for (const { entrada, exactos, exactosSin, texto } of indice) {
    const nivel = exactos.includes(con)
      ? 0
      : exactosSin.includes(sin)
        ? 1
        : exactosSin.some((e) => e.startsWith(sin))
          ? 2
          : texto.includes(` ${sin}`)
            ? 3
            : texto.includes(sin)
              ? 4
              : -1
    niveles[nivel]?.push(entrada)
  }
  return niveles.flat()
}
