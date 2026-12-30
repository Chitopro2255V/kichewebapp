import { escribir, type Palabra } from './curso'
import { Kiche } from './Kiche'

/** Pares de k'iche' y español. */
export function Lista({ palabras }: { palabras: Palabra[] }) {
  return (
    <dl className="lista">
      {palabras.map((p) => (
        <div key={p.kiche}>
          <dt>
            <Kiche>{p.kiche}</Kiche>
          </dt>
          <dd>{escribir(p.espanol)}</dd>
        </div>
      ))}
    </dl>
  )
}
