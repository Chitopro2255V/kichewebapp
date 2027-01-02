import { describe, expect, it } from 'vitest'
import { lecciones } from './curso'
import { ALTO, ANCHO, celdas, hilos, modulosPorTramo, tieneTela } from './tejido'

describe('modulosPorTramo', () => {
  it.each([[1, 10], [5, 2], [6, 2], [10, 1], [25, 1]])('con %i tramos, %i por tramo', (total, esperado) => {
    expect(modulosPorTramo(total)).toBe(esperado)
  })
})

describe('celdas', () => {
  it('cada lección, y una que no existía, tiene dibujo dentro de su módulo', () => {
    for (const id of [...lecciones.map((l) => l.id), 'una-nueva']) {
      for (let modulo = 0; modulo < 12; modulo++) {
        const dibujo = celdas(id, modulo)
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

  it('cada lección del curso tiene su propio dibujo', () => {
    for (const l of lecciones) expect(tieneTela(l.id), l.titulo).toBe(true)
  })

  it('dos lecciones seguidas no llevan los mismos hilos', () => {
    lecciones.slice(1).forEach((l, i) => expect(hilos(l.id), l.titulo).not.toBe(hilos(lecciones[i]!.id)))
  })

  it('los números se tejen con numerales mayas: barras de 5 y puntos de 1', () => {
    const filas = (n: number) => new Set(celdas('numeros', n - 1).map((c) => c.y))
    const barras = (n: number) => celdas('numeros', n - 1).filter((c) => c.ancho > 2 && c.color === 1).length / 2
    const puntos = (n: number) => celdas('numeros', n - 1).filter((c) => c.ancho === 2).length / 2
    for (let n = 1; n <= 10; n++) expect(barras(n) * 5 + puntos(n)).toBe(n)
    expect(filas(10).size).toBe(4)
  })
})
