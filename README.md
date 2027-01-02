# Aprende k'iche'

**Visita el sitio: [aprendekiche.vercel.app](https://aprendekiche.vercel.app)**

Un sitio gratuito para aprender maya k'iche', uno de los idiomas mayas de Guatemala.
Funciona en el celular y en la computadora, sin registrarse.

[![Pantalla de inicio: el saludo Saqirik, buenos días, y las lecciones con sus fajas tejidas](docs/captura.png)](https://aprendekiche.vercel.app)

## Qué tiene

- **22 lecciones en 3 niveles**, cada una con una explicación corta y sus tablas:
  1. **Presentarte**: los saludos, quién eres, dónde están las cosas, lo mío y lo tuyo, las
     preguntas y la familia.
  2. **Describir**: los adjetivos, el cuerpo, los números, los animales, la casa y la
     ropa, el calendario maya y la naturaleza.
  3. **Contar lo que haces**: los verbos de hoy, ayer y mañana, la comida, los sentidos
     y las partículas.
- **Más de 900 ejercicios** en prácticas cortas: elegir la palabra, ordenar una frase y
  completar la forma correcta.
- **Un diccionario** de 1,200 entradas que busca en k'iche' y en español.
- **Un buscador de frases** que va de español a k'iche'. Solo da frases que están en las
  lecciones: si no tiene la tuya, muestra las parecidas y sus palabras. No usa IA ni envía
  nada a internet.
- **Una faja por lección**, inspirada en los tejidos mayas. Cada práctica completa teje
  un tramo.

El avance se guarda en el navegador de cada persona. No hay cuentas ni servidor.

## De dónde sale el contenido

- ***Reta'maxik le K'iche' Mayab' Ch'ab'al***, curso del Centro de Aprendizaje de Lenguas de
  la Universidad de San Carlos de Guatemala (CALUSAC). De sus lecciones y glosarios salen
  quince lecciones.
- **[*Vocabulario K'iche'*](https://almg.org.gt/wp-content/uploads/2026/09/Vocabulario-Kiche.pdf)**,
  de la Comunidad Lingüística K'iche' de la Academia de Lenguas Mayas de Guatemala (ALMG),
  tercera edición, 2010. De ahí salen seis: el cuerpo, los animales, la casa y la ropa, el
  calendario, la naturaleza y la comida.
- ***Partículas*** y ***Guía de pronombres***, documentos de la Universidad de San Carlos de
  Guatemala (USAC). Del primero salen la lección de las partículas y los plurales de los
  adjetivos.

El diccionario reúne los dos glosarios del curso y las palabras de las lecciones que salen de
las otras fuentes. Cada lección dice al final de dónde viene. Aquí solo hay vocabulario, tablas
y frases cortas de ejemplo; el material completo es de sus autores.

Las traducciones de las frases del curso todavía no las revisa una persona que hable
k'iche'. Si lo hablas y encuentras un error, la lista está en
[`docs/por-revisar.md`](docs/por-revisar.md) y puedes avisar en
[Issues](https://github.com/Chitopro2255V/aprendekiche/issues). También puedes ayudar con las
[frases que faltan por traducir](docs/frases-por-traducir.md).

## Editar las lecciones

Hay un archivo por lección en [`src/curso/`](src/curso). El número con que empieza el
nombre da el orden. `nivel`, del 1 al 3, dice en qué grupo aparece, y `apoya`, qué lecciones
anteriores conviene repasar. Si una frase usa una palabra que se enseña más adelante, las
pruebas avisan: se agrega a la tabla "También verás en las frases".
Cada ejercicio va en una línea, en una de estas tres listas:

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
