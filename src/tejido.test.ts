import { describe, expect, it } from 'vitest'
import { lecciones } from './lecciones'
import { ALTO, ANCHO, celdas, modulosPorPalabra, palabrasTejidas } from './tejido'

describe('palabrasTejidas', () => {
  it('nada sin avance, todo si está completada, y lo dominado si quedó a medias', () => {
    expect(palabrasTejidas(5)).toBe(0)
    expect(palabrasTejidas(5, { completada: true, mejor: 35, dominadas: 5 })).toBe(5)
    expect(palabrasTejidas(5, { completada: false, mejor: 25, dominadas: 3 })).toBe(3)
  })

  it('se ajusta si después cambia el número de palabras de la lección', () => {
    expect(palabrasTejidas(6, { completada: true, mejor: 50, dominadas: 5 })).toBe(6)
    expect(palabrasTejidas(2, { completada: false, mejor: 30, dominadas: 3 })).toBe(2)
  })
})

describe('modulosPorPalabra', () => {
  it.each([[1, 10], [5, 2], [6, 2], [10, 1], [25, 1]])('con %i palabras, %i por palabra', (total, esperado) => {
    expect(modulosPorPalabra(total)).toBe(esperado)
  })
})

describe('celdas', () => {
  it('cada lección, y una que no existía, tiene dibujo dentro de su módulo', () => {
    for (const id of [...lecciones.map((l) => l.id), 42]) {
      for (let palabra = 0; palabra < 12; palabra++) {
        const dibujo = celdas(id, palabra)
        expect(dibujo.length).toBeGreaterThan(0)
        for (const c of dibujo) {
          expect(c.x).toBeGreaterThanOrEqual(0)
          expect(c.x + c.ancho).toBeLessThanOrEqual(ANCHO)
          expect(c.y).toBeGreaterThanOrEqual(0)
          expect(c.y).toBeLessThan(ALTO)
        }
      }
    }
  })

  it('los números se tejen con numerales mayas: barras de 5 y puntos de 1', () => {
    const filas = (n: number) => new Set(celdas(2, n - 1).map((c) => c.y))
    const barras = (n: number) => celdas(2, n - 1).filter((c) => c.ancho > 2 && c.color === 1).length / 2
    const puntos = (n: number) => celdas(2, n - 1).filter((c) => c.ancho === 2).length / 2
    for (let n = 1; n <= 10; n++) expect(barras(n) * 5 + puntos(n)).toBe(n)
    expect(filas(10).size).toBe(4)
  })
})
