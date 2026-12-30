import { describe, expect, it } from 'vitest'
import { ejerciciosDe, lecciones, respuestaDe, type Ejercicio, type Practica } from './curso'
import { nuevaPartida, responder, saltar, siguiente, VIDAS, type Partida } from './juego'

const practica: Practica = {
  id: 'prueba',
  titulo: 'Prueba',
  palabras: ['uno', 'dos', 'tres', 'cuatro', 'cinco'].map((n) => ({ kiche: `k-${n}`, espanol: n })),
}
const mixta: Practica = {
  id: 'mixta',
  titulo: 'Mixta',
  frases: [{ kiche: 'Le ajtij pa le tem.', espanol: 'El maestro en la silla.' }],
  formas: [{ frase: 'Iwir ___ waral.', respuesta: 'xinopan', otras: ['xatopan', 'xopan', 'xojopan'], espanol: 'Ayer llegué aquí.' }],
}
const nueva = (p: Practica = practica) => nuevaPartida(ejerciciosDe(p))
const actual = (p: Partida) => p.cola[0]!
const acertar = (p: Partida) => siguiente(responder(p, respuestaDe(actual(p))))
const fallar = (p: Partida) => siguiente(responder(p, 'otra cosa'))

describe('una partida', () => {
  it('empieza con 3 vidas y todos los ejercicios pendientes', () => {
    const p = nueva()
    expect(p).toMatchObject({ vidas: VIDAS, puntos: 0, fase: 'pregunta', dominadas: [], completada: false })
    expect(p.cola).toHaveLength(5)
  })

  it('acertar todo a la primera completa y da 10 puntos por ejercicio', () => {
    let p = nueva()
    while (p.fase !== 'fin') p = acertar(p)
    expect(p).toMatchObject({ completada: true, puntos: 50, vidas: VIDAS, porRepasar: [] })
    expect(p.dominadas).toHaveLength(5)
  })

  it('fallar quita una vida y manda el ejercicio al final, donde vale 5', () => {
    let p = nueva()
    const fallada = actual(p)
    p = fallar(p)
    expect(p.vidas).toBe(VIDAS - 1)
    expect(p.cola.at(-1)).toBe(fallada)
    while (p.fase !== 'fin') p = acertar(p)
    expect(p).toMatchObject({ completada: true, puntos: 45, porRepasar: [fallada.id] })
  })

  it('termina sin completar al quedarse sin vidas', () => {
    let p = acertar(nueva())
    for (let i = 0; i < VIDAS; i++) p = fallar(p)
    expect(p).toMatchObject({ fase: 'fin', vidas: 0, completada: false, puntos: 10 })
  })

  it('saltar no quita vida, pero el ejercicio vuelve y vale 5', () => {
    let p = nueva()
    const saltada = actual(p)
    p = saltar(p)
    expect(p).toMatchObject({ vidas: VIDAS, porRepasar: [saltada.id] })
    expect(p.cola.at(-1)).toBe(saltada)
  })

  it('ignora respuestas repetidas y pasos fuera de turno', () => {
    const p = responder(nueva(), 'otra cosa')
    expect(responder(p, 'otra más')).toBe(p)
    expect(saltar(p)).toBe(p)
    const q = nueva()
    expect(siguiente(q)).toBe(q)
  })

  it('cada pregunta tiene un turno distinto, aunque sea el mismo ejercicio', () => {
    const p = nueva({ ...mixta, formas: [] })
    expect(saltar(p).turno).not.toBe(p.turno)
  })
})

describe('las opciones', () => {
  const conTipo = (tipo: Ejercicio['tipo']) => {
    let p = nueva(tipo === 'palabra' ? practica : mixta)
    while (actual(p).tipo !== tipo) p = saltar(p)
    return p
  }

  it('de una palabra: la correcta y 3 más, de la misma práctica', () => {
    const p = conTipo('palabra')
    expect(new Set(p.opciones).size).toBe(4)
    expect(p.opciones).toContain(respuestaDe(actual(p)))
    for (const o of p.opciones) expect(practica.palabras!.map((x) => x.kiche)).toContain(o)
  })

  it('de una forma: la correcta y las 3 escritas', () => {
    expect(conTipo('forma').opciones.toSorted()).toEqual(['xatopan', 'xinopan', 'xojopan', 'xopan'])
  })

  it('de una frase: todas sus fichas, nunca ya ordenadas', () => {
    for (const azar of [() => 0, () => 0.5, () => 0.999]) {
      let p = nuevaPartida(ejerciciosDe({ ...mixta, formas: [] }), azar)
      expect(p.opciones.toSorted()).toEqual('Le ajtij pa le tem.'.split(' ').toSorted())
      expect(p.opciones.join(' ')).not.toBe('Le ajtij pa le tem.')
      p = responder(p, 'Le ajtij pa le tem.')
      expect(p.dominadas).toHaveLength(1)
    }
  })

  it('todas las prácticas del curso se pueden completar', () => {
    for (const practica of lecciones.flatMap((l) => l.practicas)) {
      let p = nueva(practica)
      while (p.fase !== 'fin') {
        const e = actual(p)
        const correcta = respuestaDe(e)
        if (e.tipo === 'frase') expect(p.opciones.toSorted()).toEqual(correcta.split(' ').toSorted())
        else expect(p.opciones.filter((o) => o === correcta)).toHaveLength(1)
        p = acertar(p)
      }
      expect(p.completada, practica.titulo).toBe(true)
    }
  })
})
