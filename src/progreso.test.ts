import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { lecciones } from './curso'

const CLAVE = 'kiche:curso'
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
    ;(await cargar()).guardar('saludos/saludar', { puntos: 40, dominadas: 5, completada: true })
    expect((await cargar()).leer()).toEqual({ 'saludos/saludar': { completada: true, mejor: 40, dominadas: 5 } })
  })

  it('conserva lo mejor de cada intento y no des-completa', async () => {
    const m = await cargar()
    m.guardar('saludos/saludar', { puntos: 50, dominadas: 5, completada: true })
    m.guardar('saludos/saludar', { puntos: 10, dominadas: 1, completada: false })
    expect(m.leer()['saludos/saludar']).toEqual({ completada: true, mejor: 50, dominadas: 5 })
  })

  it('borrar deja todo en cero', async () => {
    const m = await cargar()
    m.guardar('saludos/saludar', { puntos: 50, dominadas: 5, completada: true })
    expect(m.borrar()).toEqual({})
    expect((await cargar()).leer()).toEqual({})
  })
})

describe('prácticas que cambiaron de lección', () => {
  it('conservan su avance', async () => {
    const texto = JSON.stringify({ 'sentidos/cuerpo': bueno, 'sentidos/naturaleza': bueno, 'sentidos/ver': bueno })
    vi.stubGlobal('localStorage', almacen({ [CLAVE]: texto }))
    expect((await cargar()).leer()).toEqual({
      'cuerpo/primeras': bueno,
      'naturaleza/primeras': bueno,
      'sentidos/ver': bueno,
    })
  })
})

describe('datos dañados', () => {
  it.each(['{', 'null', '[]', '"hola"', '7'])('ignora %s', async (texto) => {
    vi.stubGlobal('localStorage', almacen({ [CLAVE]: texto }))
    expect((await cargar()).leer()).toEqual({})
  })

  it('ignora solo las prácticas con mala forma', async () => {
    const texto = JSON.stringify({
      a: bueno,
      b: { ...bueno, mejor: 'x' },
      c: null,
      d: { ...bueno, mejor: -1 },
      e: { completada: true, mejor: 50 },
    })
    vi.stubGlobal('localStorage', almacen({ [CLAVE]: texto }))
    expect((await cargar()).leer()).toEqual({ a: bueno })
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
    expect(m.guardar('saludos/saludar', { puntos: 50, dominadas: 5, completada: true })).toEqual({ 'saludos/saludar': bueno })
    expect(m.leer()).toEqual({ 'saludos/saludar': bueno })
    expect(m.borrar()).toEqual({})
  })
})

describe('siguientePractica', () => {
  const [una, dos] = lecciones
  const claves = (l: (typeof lecciones)[number]) => l.practicas.map((p) => `${l.id}/${p.id}`)
  const completas = (lista: string[]) => Object.fromEntries(lista.map((c) => [c, bueno]))

  it('da la primera sin completar, y pasa a la siguiente lección', async () => {
    const { siguientePractica } = await cargar()
    expect(siguientePractica({})).toEqual({ leccion: una, practica: una!.practicas[0] })
    const sinCompletar = { [claves(una!)[0]!]: { ...bueno, completada: false } }
    expect(siguientePractica(sinCompletar)).toEqual({ leccion: una, practica: una!.practicas[0] })
    expect(siguientePractica(completas(claves(una!)))).toEqual({ leccion: dos, practica: dos!.practicas[0] })
  })

  it('sigue después de la que se acaba de hacer, y al final vuelve a las que faltan', async () => {
    const { siguientePractica } = await cargar()
    const hecha = claves(dos!)[0]!
    expect(siguientePractica(completas([hecha]), hecha)).toEqual({ leccion: dos, practica: dos!.practicas[1] })
    const ultima = claves(lecciones.at(-1)!).at(-1)!
    expect(siguientePractica(completas([ultima]), ultima)).toEqual({ leccion: una, practica: una!.practicas[0] })
  })

  it('no da ninguna cuando todas están completas', async () => {
    const { siguientePractica } = await cargar()
    expect(siguientePractica(completas(lecciones.flatMap(claves)))).toBeUndefined()
  })
})
