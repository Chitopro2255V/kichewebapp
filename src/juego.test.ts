import { describe, expect, it } from 'vitest'
import { nuevaPartida, responder, saltar, siguiente, type Partida } from './juego'
import type { Leccion, Palabra } from './lecciones'

const p = (kiche: string, espanol: string): Palabra => ({ kiche, espanol, fuente: 'prueba' })
const dos: Leccion = { id: 1, titulo: 'Dos', palabras: [p('Jun', 'Uno'), p("Keb'", 'Dos')] }
const una: Leccion = { id: 2, titulo: 'Una', palabras: [p('Saq', 'Blanco')] }
const cinco: Leccion = {
  id: 3,
  titulo: 'Cinco',
  palabras: ['a', 'b', 'c', 'd', 'e'].map((x) => p(x, x.toUpperCase())),
}
const todas = [...dos.palabras, ...una.palabras, ...cinco.palabras]

const correcta = (x: Partida) => x.cola[0]!.kiche
const incorrecta = (x: Partida) => x.opciones.find((o) => o !== correcta(x))!
const acertar = (x: Partida) => responder(x, correcta(x))
const fallar = (x: Partida) => responder(x, incorrecta(x))
const sig = (x: Partida) => siguiente(x, todas)

describe('nuevaPartida', () => {
  it('empieza con 3 vidas, 0 puntos y todas las palabras por preguntar', () => {
    const x = nuevaPartida(cinco, todas)
    expect(x).toMatchObject({ vidas: 3, puntos: 0, fase: 'pregunta', completada: false })
    expect(x.cola).toHaveLength(5)
  })

  it.each([una, dos, cinco])('da 4 opciones distintas y una sola correcta ($titulo)', (leccion) => {
    for (let i = 0; i < 50; i++) {
      const x = nuevaPartida(leccion, todas)
      expect(new Set(x.opciones).size).toBe(4)
      expect(x.opciones.filter((o) => o === correcta(x))).toHaveLength(1)
    }
  })

  it('prefiere distractores de la misma lección', () => {
    const x = nuevaPartida(cinco, todas)
    expect(x.opciones.every((o) => cinco.palabras.some((w) => w.kiche === o))).toBe(true)
  })

  it('no ofrece otra palabra que signifique lo mismo', () => {
    const repetida = [...todas, p('Saqsaq', 'Blanco')]
    for (let i = 0; i < 50; i++) {
      expect(nuevaPartida(una, repetida).opciones).not.toContain('Saqsaq')
    }
  })
})

describe('responder', () => {
  it('acertar al primer intento da 10 puntos y domina la palabra', () => {
    const x = nuevaPartida(cinco, todas)
    const y = acertar(x)
    expect(y).toMatchObject({ puntos: 10, ganados: 10, vidas: 3, fase: 'respuesta' })
    expect(y.dominadas).toEqual([correcta(x)])
  })

  it('fallar quita una vida, no da puntos y deja la palabra por repasar', () => {
    const x = nuevaPartida(cinco, todas)
    const y = fallar(x)
    expect(y).toMatchObject({ puntos: 0, ganados: 0, vidas: 2, fase: 'respuesta' })
    expect(y.porRepasar).toEqual([correcta(x)])
    expect(y.dominadas).toEqual([])
  })

  it('un doble toque cuenta una sola vez', () => {
    const x = fallar(nuevaPartida(cinco, todas))
    expect(responder(x, correcta(x))).toBe(x)
    expect(fallar(x)).toBe(x)
  })

  it('la palabra fallada vuelve después y entonces da 5 puntos', () => {
    let x = nuevaPartida(dos, todas)
    const fallada = correcta(x)
    x = sig(fallar(x))
    expect(correcta(x)).not.toBe(fallada)
    x = sig(acertar(x))
    expect(correcta(x)).toBe(fallada)
    x = acertar(x)
    expect(x).toMatchObject({ ganados: 5, puntos: 15 })
  })
})

describe('final de la lección', () => {
  it('termina completada al dominar todas las palabras', () => {
    let x = nuevaPartida(cinco, todas)
    for (let i = 0; i < 5; i++) x = sig(acertar(x))
    expect(x).toMatchObject({ fase: 'fin', completada: true, puntos: 50 })
  })

  it('termina sin completar en la tercera falla, después de enseñar la respuesta', () => {
    let x = nuevaPartida(cinco, todas)
    x = sig(fallar(x))
    x = sig(fallar(x))
    x = fallar(x)
    expect(x).toMatchObject({ vidas: 0, fase: 'respuesta' })
    expect(sig(x)).toMatchObject({ fase: 'fin', completada: false })
  })

  it('siguiente no hace nada si todavía no se respondió', () => {
    const x = nuevaPartida(cinco, todas)
    expect(sig(x)).toBe(x)
  })
})

describe('saltar', () => {
  it('no quita vida, cuenta como intento y manda la palabra al final', () => {
    let x = nuevaPartida(dos, todas)
    const saltada = correcta(x)
    x = saltar(x, todas)
    expect(x).toMatchObject({ vidas: 3, puntos: 0, fase: 'pregunta' })
    expect(x.porRepasar).toEqual([saltada])
    x = sig(acertar(x))
    expect(correcta(x)).toBe(saltada)
    expect(acertar(x).ganados).toBe(5)
  })

  it('si solo queda una palabra, vuelve a salir', () => {
    const x = saltar(nuevaPartida(una, todas), todas)
    expect(correcta(x)).toBe('Saq')
    expect(x.opciones).toHaveLength(4)
  })

  it('no hace nada mientras se muestra la respuesta', () => {
    const x = acertar(nuevaPartida(cinco, todas))
    expect(saltar(x, todas)).toBe(x)
  })
})
