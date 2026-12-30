# Aprende k'iche'

Sitio para practicar maya k'iche': 15 lecciones en 3 niveles y un diccionario. Sin
cuentas ni servidor: el avance se guarda en el navegador.

Las lecciones siguen el curso *Reta'maxik le K'iche' Mayab' Ch'ab'al*. El diccionario
sale de sus dos glosarios. Aquí solo hay vocabulario, tablas y frases cortas de
ejemplo; el material completo es de sus autores.

Las traducciones de las frases todavía no las revisa una persona que hable k'iche'.
La lista está en [`docs/por-revisar.md`](docs/por-revisar.md).

## Editar las lecciones

Hay un archivo por lección en [`src/curso/`](src/curso). El número con que empieza el
nombre da el orden. Cada ejercicio va en una línea, en una de estas tres listas:

```json
"palabras": [{ "kiche": "Tz'i'", "espanol": "Perro" }],
"frases": [{ "kiche": "¿La utz wach lal?", "espanol": "¿Cómo está usted?" }],
"formas": [{ "frase": "Iwir ___ pa le tijob'al.", "respuesta": "xinopan", "otras": ["xatopan", "xopan", "xojopan"], "espanol": "Ayer llegué a la escuela.", "pista": "yo, llegar" }]
```

- **palabras:** se elige entre 4. Las otras 3 salen de la misma lista, así que no debe
  haber dos con el mismo significado.
- **frases:** se ordenan. Solo sirven las que tienen un único orden correcto.
- **formas:** se llena el hueco `___`.

En las explicaciones, lo que va en k'iche' se escribe entre `*asteriscos*`.

Se puede editar directamente en GitHub. Al guardar en `master`, Vercel publica el
cambio. Si falta algo, se repite una palabra o el archivo queda mal escrito, la
publicación se detiene y el sitio sigue como estaba.

El diccionario está en [`src/diccionario.json`](src/diccionario.json), una palabra por
línea.

## Desarrollo

```bash
npm install
npm run dev
```

| Comando | Qué hace |
|---|---|
| `npm test` | Pruebas de las lecciones, el diccionario, el juego y el avance |
| `npm run build` | Pruebas, tipos y compilación en `dist/` |

- `src/curso.ts`: carga las lecciones
- `src/juego.ts`: reglas (vidas, puntos, repaso)
- `src/progreso.ts`: avance en `localStorage`
- `src/buscar.ts`: búsqueda en el diccionario
- `src/tejido.ts` y `src/Faja.tsx`: la faja de cada lección. Una lección nueva usa un
  dibujo libre hasta que se le agregue el suyo
- `src/Inicio.tsx`, `src/Leccion.tsx`, `src/Practica.tsx`, `src/Pregunta.tsx`,
  `src/Resultado.tsx`, `src/Diccionario.tsx`: pantallas

Hecho con Vite, React y TypeScript.
