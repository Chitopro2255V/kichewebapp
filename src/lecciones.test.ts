import { describe, expect, it } from 'vitest'
import { buscarLeccion, escribir, lecciones, niveles } from './lecciones'

describe('lecciones.json', () => {
  it('conserva los 3 niveles y las 9 lecciones originales', () => {
    expect(niveles.map((n) => n.id)).toEqual(['basico', 'intermedio', 'avanzado'])
    expect(lecciones.length).toBeGreaterThanOrEqual(9)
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

  it.each([
    ['Seis', "Waqib'"],
    ['Cerdo', 'Aq'],
    ['Maíz', 'Ixim'],
    ['Enojo', 'Oyowal'],
  ])('ya no trae la traducción equivocada de "%s"', (espanol, kiche) => {
    const palabra = lecciones.flatMap((l) => l.palabras).find((p) => p.espanol === espanol)
    expect(palabra?.kiche).toBe(kiche)
  })
})

describe('buscarLeccion', () => {
  it('encuentra por id, y undefined si no existe', () => {
    expect(buscarLeccion(2)?.titulo).toBe('Números del 1 al 10')
    expect(buscarLeccion(999)).toBeUndefined()
    expect(buscarLeccion(NaN)).toBeUndefined()
  })
})

describe('escribir', () => {
  it('muestra el apóstrofo tipográfico', () => {
    expect(escribir("Tz'i'")).toBe('Tz’i’')
  })
})
