import { expect, it } from 'vitest'
import { saludoDeLaHora } from './saludo'

it.each([
  [0, 'Buenas noches'],
  [4, 'Buenas noches'],
  [5, 'Buenos días'],
  [11, 'Buenos días'],
  [12, 'Buenas tardes'],
  [17, 'Buenas tardes'],
  [18, 'Buenas noches'],
  [23, 'Buenas noches'],
])('a las %i saluda con "%s"', (hora, espanol) => {
  expect(saludoDeLaHora(hora).espanol).toBe(espanol)
})
