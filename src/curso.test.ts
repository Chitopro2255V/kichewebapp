import { describe, expect, it } from 'vitest'
import {
  buscarLeccion,
  buscarPractica,
  completo,
  ejerciciosDe,
  escribir,
  lecciones,
  niveles,
  respuestaDe,
  type Leccion,
} from './curso'

const sinRepetir = (lista: string[]) => expect(new Set(lista).size, lista.join(' | ')).toBe(lista.length)
const lleno = (texto: unknown, que: string) => expect(String(texto ?? '').trim(), que).not.toBe('')
const palabrasDe = (texto: string) => texto.toLowerCase().match(/[\p{L}']+/gu) ?? []
/** Las palabras en k'iche' que una lección muestra con su significado. */
const ensena = (l: Leccion) =>
  [
    ...l.explicacion.flatMap((parrafo) => parrafo.split('*').filter((_, i) => i % 2)),
    ...l.tablas.flatMap((t) => t.filas.flatMap(([, ...celdas]) => celdas)),
    ...l.practicas.flatMap((p) => (p.palabras ?? []).map((x) => x.kiche)),
  ].flatMap(palabrasDe)
const enPares = (texto: string) => expect((texto.match(/\*/g) ?? []).length % 2, `falta cerrar un * en: ${texto}`).toBe(0)

describe('curso', () => {
  it('no repite el id de ninguna lección', () => sinRepetir(lecciones.map((l) => l.id)))

  it('reparte todas las lecciones en niveles, en orden', () => {
    expect(niveles.flatMap((n) => n.lecciones)).toEqual(lecciones)
    for (const n of niveles) expect(n.lecciones.length, n.nombre).toBeGreaterThan(0)
  })

  it('pone cada tema después de la lección que enseña lo que necesita', () => {
    expect(niveles.map((n) => [n.nombre, n.lecciones.map((l) => l.id)])).toEqual([
      [
        'Nivel 1: Presentarte',
        ['saludos', 'quien-eres', 'como-estan', 'posesivos', 'estar-y-tener', 'preguntas', 'familia'],
      ],
      [
        'Nivel 2: Describir',
        [
          'adjetivos',
          'cuerpo',
          'numeros',
          'animales',
          'casa-y-ropa',
          'uno-y-muchos',
          'calendario',
          'naturaleza',
        ],
      ],
      [
        'Nivel 3: Contar lo que haces',
        ['verbos-hoy', 'ayer-y-manana', 'estar-haciendo', 'verbos-con-objeto', 'comida', 'sentidos', 'particulas'],
      ],
    ])
  })

  it('ninguna frase usa una palabra que se enseña hasta más adelante', () => {
    const adelantadas = lecciones.flatMap((l, i) => {
      const yaVistas = new Set(lecciones.slice(0, i + 1).flatMap(ensena))
      const despues = new Set(lecciones.slice(i + 1).flatMap(ensena))
      const usadas = l.practicas.flatMap(ejerciciosDe).filter((e) => e.tipo !== 'palabra').flatMap((e) => palabrasDe(completo(e)))
      return [...new Set(usadas)].filter((p) => !yaVistas.has(p) && despues.has(p)).map((p) => `${l.id}: ${p}`)
    })
    expect(adelantadas).toEqual([])
  })

  it('cada lección se apoya en una o dos anteriores', () => {
    const ids = lecciones.map((l) => l.id)
    expect(lecciones[0]!.apoya).toEqual([])
    lecciones.slice(1).forEach((l, i) => {
      expect([1, 2], l.id).toContain(l.apoya.length)
      for (const id of l.apoya) expect(ids.slice(0, i + 1), `${l.id} se apoya en ${id}`).toContain(id)
    })
  })
})

describe.each(lecciones)('$titulo', (leccion) => {
  it('tiene título, fuente y explicación', () => {
    lleno(leccion.titulo, 'falta el título')
    lleno(leccion.kiche, "falta el título en k'iche'")
    lleno(leccion.fuente, 'falta de dónde salió')
    expect(leccion.id).toMatch(/^[a-z0-9-]+$/)
    expect(leccion.explicacion.length).toBeGreaterThan(0)
    leccion.explicacion.forEach(enPares)
  })

  it('tiene tablas parejas', () => {
    for (const t of leccion.tablas) {
      t.columnas.forEach(enPares)
      for (const fila of t.filas) expect(fila.length, `${t.titulo}: ${fila}`).toBe(t.columnas.length)
    }
  })

  it('no repite el id de ninguna práctica', () => sinRepetir(leccion.practicas.map((p) => p.id)))

  describe.each(leccion.practicas)('$titulo', (practica) => {
    const { palabras = [], frases = [], formas = [] } = practica

    it('tiene ejercicios, todos completos', () => {
      lleno(practica.titulo, 'falta el título')
      expect(practica.id).toMatch(/^[a-z0-9-]+$/)
      expect(ejerciciosDe(practica).length).toBeGreaterThan(0)
      for (const e of ejerciciosDe(practica)) {
        lleno(respuestaDe(e), "falta el k'iche'")
        lleno(e.espanol, `falta el español de ${respuestaDe(e)}`)
      }
    })

    it('no tiene dos respuestas para la misma palabra', () => {
      if (palabras.length > 0) expect(palabras.length, 'hacen falta 4 palabras para armar las opciones').toBeGreaterThan(3)
      sinRepetir(palabras.map((p) => p.kiche))
      sinRepetir(palabras.map((p) => p.espanol))
    })

    it('las frases se pueden ordenar', () => {
      for (const f of frases) {
        const fichas = f.kiche.split(' ')
        expect(fichas.length, f.kiche).toBeGreaterThan(1)
        expect(fichas.every(Boolean), `espacio de más en: ${f.kiche}`).toBe(true)
      }
    })

    it('las formas tienen un hueco y 4 opciones distintas', () => {
      for (const f of formas) {
        expect(f.frase.split('___').length, f.frase).toBe(2)
        expect(f.otras.length, f.frase).toBe(3)
        sinRepetir([f.respuesta, ...f.otras])
      }
    })
  })
})

describe('buscar una lección o práctica', () => {
  it('la encuentra por id, y undefined si no existe', () => {
    const l = lecciones[1]!
    expect(buscarLeccion(l.id)).toBe(l)
    expect(buscarLeccion('no-existe')).toBeUndefined()
    expect(buscarPractica(l, l.practicas[0]!.id)).toBe(l.practicas[0])
    expect(buscarPractica(l, 'no-existe')).toBeUndefined()
  })
})

// Errores del glosario o de versiones anteriores que no deben volver.
describe('palabras corregidas', () => {
  it.each([
    ['Setenta', "Lajuj ukajk'al"],
    ['Sesenta', "Oxk'al"],
    ['Seis', "Waqib'"],
    ['Buenas noches', "Xokaq'ab'"],
  ])('"%s" es "%s"', (espanol, kiche) => {
    const todas = lecciones.flatMap((l) => l.practicas.flatMap((p) => p.palabras ?? []))
    expect(todas.find((p) => p.espanol === espanol)?.kiche).toBe(kiche)
  })
})

describe('completo', () => {
  it('llena el hueco de una forma', () => {
    const [e] = ejerciciosDe({
      id: 'x',
      titulo: 'X',
      formas: [{ frase: 'Iwir ___ waral.', respuesta: 'xinopan', otras: [], espanol: 'Ayer llegué aquí.' }],
    })
    expect(completo(e!)).toBe('Iwir xinopan waral.')
  })
})

describe('escribir', () => {
  it('muestra el apóstrofo tipográfico', () => {
    expect(escribir("Tz'i'")).toBe('Tz’i’')
  })
})
