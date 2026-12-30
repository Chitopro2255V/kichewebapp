import type { CSSProperties } from 'react'
import { ALTO, ANCHO, celdas, hilos, modulosPorTramo } from './tejido'

const BORDE = 3
const ALTO_TOTAL = ALTO + BORDE * 2

type Props = {
  leccionId: string
  total: number
  tejidas: number
  /** Anima el último tramo, recién tejido. */
  animar?: boolean
}

/** Cada ejercicio o práctica que dominas teje un tramo; lo que falta se ve como dibujo sobre los hilos. */
export function Faja({ leccionId, total, tejidas, animar = false }: Props) {
  const modulos = modulosPorTramo(total)
  const anchoTramo = modulos * ANCHO
  const { fondo, uno, dos } = hilos(leccionId)

  return (
    <svg
      className="faja"
      viewBox={`0 0 ${total * anchoTramo} ${ALTO_TOTAL}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      style={{ '--fondo': fondo, '--uno': uno, '--dos': dos } as CSSProperties}
    >
      {Array.from({ length: total }, (_, tramo) => {
        const tejida = tramo < tejidas
        const nueva = animar && tramo === tejidas - 1
        return (
          <g key={tramo} transform={`translate(${tramo * anchoTramo} 0)`}>
            <g className={`tramo ${tejida ? 'tejido' : 'hilos'} ${nueva ? 'nuevo' : ''}`}>
              {tejida ? (
                <>
                  <rect className="fondo" width={anchoTramo} height={ALTO_TOTAL} />
                  <rect className="dos" width={anchoTramo} height={1} />
                  <rect className="dos" width={anchoTramo} height={1} y={ALTO_TOTAL - 1} />
                </>
              ) : (
                Array.from({ length: Math.ceil(anchoTramo / 2) }, (_, i) => (
                  <rect key={i} className="urdimbre" x={i * 2} width={0.5} height={ALTO_TOTAL} />
                ))
              )}
              {Array.from({ length: modulos }, (_, m) =>
                celdas(leccionId, tramo * modulos + m).map((c) => (
                  <rect
                    key={`${m}-${c.x}-${c.y}`}
                    className={c.color === 1 ? 'uno' : 'dos'}
                    x={m * ANCHO + c.x}
                    y={BORDE + c.y}
                    width={c.ancho}
                    height={1}
                  />
                )),
              )}
            </g>
          </g>
        )
      })}
    </svg>
  )
}
