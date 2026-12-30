import { escribir } from './curso'

/** Todo lo que está en k'iche' se marca con su idioma y su propia letra. */
export function Kiche({ children, className = '' }: { children: string; className?: string }) {
  return (
    <span lang="quc" className={`kiche ${className}`}>
      {escribir(children)}
    </span>
  )
}

/** Texto en español con pedazos en k'iche' entre *asteriscos*. */
export function Mixto({ children }: { children: string }) {
  return children.split('*').map((parte, i) => (i % 2 ? <Kiche key={i}>{parte}</Kiche> : escribir(parte)))
}
