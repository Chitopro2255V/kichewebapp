import { describe, expect, it } from 'vitest'
import { buscar, diccionario } from './buscar'

const kiche = (texto: string) => buscar(texto).map((e) => e.kiche)

describe('diccionario.json', () => {
  it('tiene todas las entradas completas y sin repetir', () => {
    for (const e of diccionario) {
      expect(e.kiche.trim(), JSON.stringify(e)).not.toBe('')
      expect(e.espanol.trim(), JSON.stringify(e)).not.toBe('')
    }
    expect(new Set(diccionario.map((e) => e.kiche)).size).toBe(diccionario.length)
  })
})

describe('buscar', () => {
  it('sin texto da todo el diccionario', () => {
    expect(buscar('')).toBe(diccionario)
    expect(buscar('   ')).toBe(diccionario)
  })

  it.each([
    ["tz'i'", "Tz'i'"],
    ['tz’i’', "Tz'i'"],
    ['tzi', "Tz'i'"],
    ['perro', "Tz'i'"],
    ['PERRO', "Tz'i'"],
    ['arbol', "Che'"],
    ['Árbol', "Che'"],
    ['nino', "Ak'al"],
    ['quetzaltenango', "Xelaju'"],
    ['muelas', "Ka'"],
    ['blanco', 'Saq'],
  ])('"%s" encuentra %s entre los primeros', (texto, esperado) => {
    expect(kiche(texto).slice(0, 3)).toContain(esperado)
  })

  it('lo escrito con apóstrofo va antes que lo parecido', () => {
    expect(kiche("k'el")[0]).toBe("K'el")
    expect(kiche('sol')[0]).toBe("Q'ij")
  })

  it('no encuentra lo que no está, ni falla con símbolos', () => {
    expect(buscar('zzzz')).toEqual([])
    expect(buscar('(*[')).toEqual([])
    expect(buscar("'")).toEqual([])
  })
})
