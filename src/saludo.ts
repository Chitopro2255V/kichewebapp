import { todasLasPalabras, type Palabra } from './lecciones'

/** El saludo que toca a esta hora, tomado de la primera lección. */
export function saludoDeLaHora(hora: number): Palabra {
  const espanol = hora >= 5 && hora < 12 ? 'Buenos días' : hora >= 12 && hora < 18 ? 'Buenas tardes' : 'Buenas noches'
  return todasLasPalabras.find((p) => p.espanol === espanol) ?? todasLasPalabras[0]!
}
