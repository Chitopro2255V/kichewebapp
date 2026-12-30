import { lecciones, type Palabra } from './curso'

/** El saludo que toca a esta hora, tomado de la primera práctica. */
export function saludoDeLaHora(hora: number): Palabra {
  const espanol = hora >= 5 && hora < 12 ? 'Buenos días' : hora >= 12 && hora < 18 ? 'Buenas tardes' : 'Buenas noches'
  const palabras = lecciones[0]!.practicas[0]!.palabras ?? []
  return palabras.find((p) => p.espanol === espanol) ?? { kiche: 'Saqirik', espanol: 'Buenos días' }
}
