# Aprende k'iche'

Sitio para practicar vocabulario maya k'iche' con lecciones cortas. Sin cuentas ni
servidor: el avance se guarda en el navegador.

## Editar las lecciones

Todo está en [`src/lecciones.json`](src/lecciones.json), una palabra por línea:

```json
{ "kiche": "Tz'i'", "espanol": "Perro", "fuente": "Mondloch 2020, p. 403" }
```

Se puede editar directamente en GitHub. Al guardar en `master`, Vercel publica el
cambio. Si falta la fuente, se repite una palabra o el archivo queda mal escrito, la
publicación se detiene y el sitio sigue como estaba.

Una lección nueva necesita un `id` que no se haya usado.

De dónde salió cada palabra: [`docs/vocabulario.md`](docs/vocabulario.md).

## Desarrollo

```bash
npm install
npm run dev
```

| Comando | Qué hace |
|---|---|
| `npm test` | Pruebas de las lecciones, el juego y el progreso |
| `npm run build` | Pruebas, tipos y compilación en `dist/` |

- `src/juego.ts`: reglas (vidas, puntos, repaso)
- `src/progreso.ts`: avance en `localStorage`
- `src/tejido.ts` y `src/Faja.tsx`: la faja de cada lección
- `src/Inicio.tsx`, `src/Ejercicio.tsx`, `src/Resultado.tsx`: pantallas

Hecho con Vite, React y TypeScript.
