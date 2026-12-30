import { escribir } from './lecciones'

/** Todo lo que está en k'iche' se marca con su idioma y su propia letra. */
export function Kiche({ children, className = '' }: { children: string; className?: string }) {
  return (
    <span lang="quc" className={`kiche ${className}`}>
      {escribir(children)}
    </span>
  )
}
