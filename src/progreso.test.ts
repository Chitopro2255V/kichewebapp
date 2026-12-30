import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { lecciones } from './lecciones'

const CLAVE = 'kiche:progreso'
const bueno = { completada: true, mejor: 50, dominadas: 5 }

function almacen(inicial: Record<string, string> = {}) {
  const datos = new Map(Object.entries(inicial))
  return {
    getItem: (k: string) => datos.get(k) ?? null,
    setItem: (k: string, v: string) => void datos.set(k, v),
    removeItem: (k: string) => void datos.delete(k),
  }
}
// El módulo guarda una copia en memoria: cada prueba lo carga de nuevo, como al recargar la página.
const cargar = async () => (vi.resetModules(), await import('./progreso'))

beforeEach(() => vi.stubGlobal('localStorage', almacen()))
afterEach(() => vi.unstubAllGlobals())

describe('guardar y leer', () => {
  it('sobrevive a recargar la página', async () => {
    ;(await cargar()).guardar(1, { puntos: 40, dominadas: 5, completada: true })
    expect((await cargar()).leer()).toEqual({ 1: { completada: true, mejor: 40, dominadas: 5 } })
  })

  it('conserva lo mejor de cada intento y no des-completa', async () => {
    const m = await cargar()
    m.guardar(1, { puntos: 50, dominadas: 5, completada: true })
    m.guardar(1, { puntos: 10, dominadas: 1, completada: false })
    expect(m.leer()[1]).toEqual({ completada: true, mejor: 50, dominadas: 5 })
  })

  it('borrar deja todo en cero', async () => {
    const m = await cargar()
    m.guardar(1, { puntos: 50, dominadas: 5, completada: true })
    expect(m.borrar()).toEqual({})
    expect((await cargar()).leer()).toEqual({})
  })
})

describe('datos dañados', () => {
  it.each(['{', 'null', '[]', '"hola"', '7'])('ignora %s', async (texto) => {
    vi.stubGlobal('localStorage', almacen({ [CLAVE]: texto }))
    expect((await cargar()).leer()).toEqual({})
  })

  it('ignora solo las lecciones con mala forma', async () => {
    const texto = JSON.stringify({ 1: bueno, 2: { ...bueno, mejor: 'x' }, 3: null, 4: { ...bueno, mejor: -1 }, 5: { completada: true, mejor: 50 } })
    vi.stubGlobal('localStorage', almacen({ [CLAVE]: texto }))
    expect((await cargar()).leer()).toEqual({ 1: bueno })
  })
})

describe('almacenamiento bloqueado', () => {
  it('se juega igual, con el avance en memoria', async () => {
    const falla = () => {
      throw new Error('bloqueado')
    }
    vi.stubGlobal('localStorage', { getItem: falla, setItem: falla, removeItem: falla })
    const m = await cargar()
    expect(m.leer()).toEqual({})
    expect(m.guardar(1, { puntos: 50, dominadas: 5, completada: true })).toEqual({ 1: bueno })
    expect(m.leer()).toEqual({ 1: bueno })
    expect(m.borrar()).toEqual({})
  })
})

describe('siguienteLeccion', () => {
  it('da la primera sin completar, y undefined con todas completas', async () => {
    const { siguienteLeccion } = await cargar()
    expect(siguienteLeccion(lecciones, {})?.id).toBe(1)
    expect(siguienteLeccion(lecciones, { 1: bueno, 2: { ...bueno, completada: false } })?.id).toBe(2)
    const todas = Object.fromEntries(lecciones.map((l) => [l.id, bueno]))
    expect(siguienteLeccion(lecciones, todas)).toBeUndefined()
  })
})
