import { describe, expect, it } from 'vitest'
import { buscarLeccion, escribir, lecciones, niveles } from './lecciones'

describe('lecciones.json', () => {
  it('tiene niveles, y todos con lecciones', () => {
    expect(niveles.length).toBeGreaterThan(0)
    for (const n of niveles) expect(n.lecciones.length, n.nombre).toBeGreaterThan(0)
  })

  it('no repite el id de ninguna lección', () => {
    const ids = lecciones.map((l) => l.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  describe.each(lecciones)('$titulo', (leccion) => {
    it('tiene título y palabras', () => {
      expect(leccion.titulo.trim()).not.toBe('')
      expect(leccion.palabras.length).toBeGreaterThan(0)
    })

    it.each(leccion.palabras)('"$espanol" está completa y tiene fuente', (p) => {
      expect(p.kiche.trim()).not.toBe('')
      expect(p.espanol.trim()).not.toBe('')
      expect(p.fuente?.trim(), 'falta de dónde salió la traducción').toBeTruthy()
    })

    it('no repite palabras', () => {
      const kiche = leccion.palabras.map((p) => p.kiche)
      const espanol = leccion.palabras.map((p) => p.espanol)
      expect(new Set(kiche).size).toBe(kiche.length)
      expect(new Set(espanol).size).toBe(espanol.length)
    })
  })

  // Errores de la versión anterior que no deben volver.
  it.each([
    ['Seis', 'Waqlajuj'],
    ['Cerdo', "Ch'o"],
    ['Hermano o hermana', "Achijab'"],
    ['Enojo', 'Chaj'],
    ['Miedo', "K'ix"],
  ])('"%s" no es "%s"', (espanol, kiche) => {
    const palabras = lecciones.flatMap((l) => l.palabras)
    expect(palabras.some((p) => p.espanol === espanol && p.kiche === kiche)).toBe(false)
  })
})

describe('buscarLeccion', () => {
  it('encuentra por id, y undefined si no existe', () => {
    expect(buscarLeccion(lecciones[1]!.id)).toBe(lecciones[1])
    expect(buscarLeccion(999)).toBeUndefined()
    expect(buscarLeccion(NaN)).toBeUndefined()
  })
})

describe('escribir', () => {
  it('muestra el apóstrofo tipográfico', () => {
    expect(escribir("Tz'i'")).toBe('Tz’i’')
  })
})
