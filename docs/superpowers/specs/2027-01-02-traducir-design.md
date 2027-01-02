# Traducir de español a k'iche'

**Para qué:** que una persona escriba una frase en español y vea cómo se dice en k'iche', sin que el sitio
le enseñe algo equivocado.

## Opciones

| Opción | A favor | En contra |
|---|---|---|
| **Buscador de frases** (elegida) | Gratis, sin servidor, todo sale de las fuentes | Solo sabe lo que ya tiene |
| Armar frases con las tablas | Frases nuevas y bien formadas | Solo ciertos tipos; puede venir después |
| Traductor con IA | Cualquier texto | Cuesta por uso y se equivoca sin avisar; hay pocos datos de k'iche' |

## Cómo funciona

- Busca en las frases, formas y palabras de las lecciones (`src/frases.ts`). No distingue mayúsculas, tildes
  ni signos.
- **Si está,** da todas las maneras de decirla y nada más.
- **Si no está,** lo dice, y muestra hasta 5 parecidas con un enlace a su lección. Una palabra rara
  (*mercado*) pesa más que una común (*mi*).
- **Palabra por palabra:** hasta 3 entradas del diccionario. Reconoce plurales, femeninos y verbos
  conjugados (*quiero*, querer). Dice cuáles no están.
- Todo pasa en el navegador. La búsqueda no se guarda ni se envía.

## Lo que no hace

No junta palabras para formar frases. Las frases de uso diario que faltan están en
`docs/frases-por-traducir.md`; cuando estén traducidas se agregan a una lección o a una lista propia.
