# Vocabulario por temas: seis lecciones nuevas

Fecha: 2027-01-02. Estado: aprobado. Amplía `2026-12-30-curso-design.md`.

**Intención.** Más contenido con frases que ya vienen traducidas por la Academia de Lenguas
Mayas de Guatemala (*Vocabulario K'iche'*, 3.ª edición, 2010), para no alargar la lista que
revisa la profesora.

**Qué se construye.** Seis lecciones repartidas dentro de los tres niveles:
el cuerpo, los animales, la comida, la casa y la ropa, la naturaleza y los días del
calendario maya. Mismo formato, mismas reglas y una faja propia para cada una.

**Reglas del contenido**

- Cada palabra y cada frase se compara con el libro. Si la traducción no corresponde a la
  frase, no se usa o se corrige y va a `docs/por-revisar.md`.
- *Ri* se deja como en el libro; la primera lección explica que equivale al *le* del curso.
- Lo que no está en el libro (el orden de los días, algunas formas de las tablas) va a la
  lista por revisar. *Ch'ek* y *a'* no se practican: las fuentes no coinciden.
- Al diccionario solo entran las palabras que se enseñan. El vocabulario completo, unas
  2,400 palabras más, espera el permiso de la Academia.

**Enfoques considerados.** Solo ampliar el diccionario (no da práctica), agregar frases de
ejemplo a cada entrada (reproduce casi todo el libro) o lecciones por tema (elegido).

**Orden.** Al principio los temas iban en un cuarto grupo, al final. Se repartieron para que el
sitio se siga de principio a fin y cada nivel diga qué se aprende:

1. *Presentarte*: suma el cuerpo y los animales, que practican *mi, tu, su*.
2. *Describir*: suma la casa y la ropa (después de los adjetivos), el calendario (después de los
   números) y la naturaleza (después de los plurales).
3. *Contar lo que haces*: suma la comida, después de los verbos con objeto.

Lo que un ejercicio pide responder ya se enseñó en esa lección o en una anterior. Los verbos que
todavía no se enseñan solo aparecen escritos dentro de la frase, con su traducción.

**Añadido: las partículas.** Última lección del nivel 3, a partir de un documento de la USAC. El
documento solo da listas, así que cada frase de ejemplo sale tal cual del curso o del vocabulario de
la ALMG. Las partículas sin traducción de una palabra (*la*, *wi*, *taq*, *qas*) van en una tabla que
dice para qué sirven, y se practican dentro de una frase.

## Añadido: orden y apoyo entre lecciones

Se contó qué palabras usan las frases antes de que una lección las enseñe. Cambios:

- **Preguntar** y **La familia** pasan al nivel 1: las preguntas se usan desde la segunda lección, y la
  familia practica los posesivos. **El cuerpo** y **Los animales** pasan al nivel 2, después de los
  adjetivos, porque sus frases usan colores y cualidades.
- Las palabras básicas del cuerpo (ojo, boca, mano) y de la naturaleza (sol, luna, lluvia) estaban en la
  lección 21. Ahora abren *El cuerpo* y *La naturaleza*. Quien ya las practicó conserva su avance.
- La tabla «También verás en las frases» adelanta las palabras que se enseñan después.
- Cada lección enlaza una o dos anteriores (`apoya`).

Dos pruebas de `src/curso.test.ts` cuidan esto: ninguna frase usa una palabra que solo se enseña después, y
cada lección se apoya en lecciones anteriores.

Se consideró cambiar todo el orden. Se probaron diez alternativas y ninguna bajaba de 41 palabras adelantadas (antes
eran 49), así que se movió solo lo que tenía una razón clara.
