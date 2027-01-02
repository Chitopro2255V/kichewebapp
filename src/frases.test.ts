import { describe, expect, it } from 'vitest'
import { traducir } from './frases'

const frases = (texto: string) => traducir(texto).frases.map((f) => f.kiche)
const palabras = (texto: string) =>
  Object.fromEntries(traducir(texto).palabras.map((p) => [p.buscada, p.entradas.map((e) => e.kiche)]))

describe('una frase que el sitio tiene', () => {
  it.each([
    ['¿Cómo te llamas?', "¿Jas ab'i' at?"],
    ['como te llamas', "¿Jas ab'i' at?"],
    ['ME DUELE LA CABEZA', "K'ax nujolom."],
    ['buenas noches', "Xokaq'ab'"],
    ['mi amigo', "Wachi'l"],
    ['mi casa', 'Wachoch'],
  ])('"%s" es %s', (texto, kiche) => {
    expect(traducir(texto).igual).toBe(true)
    expect(frases(texto)).toContain(kiche)
  })

  it('da todas las maneras de decirla y ninguna parecida', () => {
    expect(frases('me duele la cabeza')).toEqual(["K'ax nujolom.", "K'ax nujolom kinna'o."])
  })
})

describe('una frase que no tiene', () => {
  it.each([
    ['tengo dos perros', 'Tengo dos hermanas mayores.'],
    ['mañana voy al mercado', 'Voy con mi mamá al mercado.'],
    ['gracias, buenas noches', 'Buenas noches'],
  ])('"%s" muestra "%s" entre las parecidas', (texto, parecida) => {
    const r = traducir(texto)
    expect(r.igual).toBe(false)
    expect(r.frases.map((f) => f.espanol)).toContain(parecida)
  })

  it('da pocas y sin repetir', () => {
    const r = frases('tu mamá está en la casa de mi amigo')
    expect(r.length).toBeGreaterThan(0)
    expect(r.length).toBeLessThanOrEqual(5)
    expect(new Set(r).size).toBe(r.length)
  })

  it.each(['no entiendo', 'el', 'zzzz', '¿?', '', '   '])('"%s" no da frases que no vienen al caso', (texto) => {
    expect(traducir(texto)).toMatchObject({ igual: false, frases: [] })
  })
})

describe('palabra por palabra', () => {
  it('encuentra plurales y femeninos', () => {
    expect(palabras('perros')['perros']).toContain("Tz'i'")
    expect(palabras('flores')['flores']).toContain("Kotz'i'j")
    expect(palabras('bonita')['bonita']).toContain("Je'l")
  })

  it('deja sin entradas lo que no está, y no repite palabras', () => {
    expect(traducir('computadora, agua, agua').palabras.map((p) => [p.buscada, p.entradas.length > 0])).toEqual([
      ['computadora', false],
      ['agua', true],
    ])
  })

  it.each([
    ['quiero', 'Querer'],
    ['entiendo', 'Entender'],
    ['descansamos', 'Descansar'],
    ['jugaron', 'Jugar'],
    ['voy', 'Ir'],
  ])('"%s" lleva al verbo %s', (texto, verbo) => {
    expect(traducir(texto).palabras[0]!.entradas.map((e) => e.espanol).join()).toContain(verbo)
  })

  it('prefiere el verbo al sustantivo, y encuentra lo que se dice con dos palabras', () => {
    expect(palabras('mi hermano trabaja')['trabaja']).toContain('Chakunik')
    expect(palabras('tengo hambre')['hambre']).toEqual(['Numik'])
  })

  it('respeta la tilde cuando cambia el significado', () => {
    expect(palabras('mamá bonita')['mamá']).toEqual(['Nan'])
    expect(palabras('tú hablas')['tú']).toContain('At')
  })

  it('devuelve las palabras como se escribieron', () => {
    expect(traducir('¿Dónde está el Baño?').palabras.map((p) => p.buscada)).toEqual(['dónde', 'baño'])
  })

  it('se salta artículos y preposiciones, y no sale si la frase está', () => {
    expect(Object.keys(palabras('el perro de la casa'))).toEqual(['perro', 'casa'])
    expect(traducir('¿Cómo te llamas?').palabras).toEqual([])
  })
})
