# Aprende K'iche': reconstrucción sin Python

Fecha: 2026-12-30. Estado: aprobado.

## Intención

Volver a poner en línea la app para aprender k'iche', que era Flask + SQLite en
Railway, como sitio estático: código y lecciones en GitHub, publicación
automática en Vercel, sin servidor ni base de datos que mantener.

## Objetivos

- Entrar y empezar a practicar sin registrarse.
- Los mismos tres niveles y las mismas 9 lecciones, con avance visible.
- Vocabulario revisado contra diccionarios de k'iche'.
- Lecciones en un archivo que se edita directamente en GitHub.

## Fuera de alcance

- Cuentas, sincronización entre aparatos y base de datos.
- Audio, imágenes por palabra (el campo `imagen` apuntaba a archivos que nunca
  existieron) y niveles nuevos.

## Lo que sería un fracaso

- Enseñar una palabra incorrecta. Lo que no se pueda confirmar no se publica.
- Perder el avance al recargar la página.

## Enfoques considerados

1. **Vite + React estático, en Vercel, progreso en el navegador (elegido).** Sin
   servidor, gratis, y cada cambio en GitHub se publica solo. A cambio, el avance
   no pasa de un aparato a otro.
2. **Lo mismo con cuentas y Supabase.** Sincroniza aparatos, pero agrega login y
   una base de datos que mantener. Se descartó: no hace falta por ahora.
3. **Solo GitHub Pages.** También sirve para un sitio estático; se prefirió Vercel
   por las vistas previas de cada rama.

## Comportamiento

**Inicio.** Qué es, avance total y un botón para empezar o continuar en la
siguiente lección sin terminar.

**Lecciones.** Básico, Intermedio y Avanzado. Cada lección muestra cuántas
palabras tiene, si está completada y el mejor puntaje. Todas están abiertas.

**Ejercicio.** Se muestra la palabra en español y 4 opciones en k'iche'.

- 3 vidas. Fallar quita una y enseña la respuesta correcta.
- Acertar da 10 puntos si es al primer intento de esa palabra, 5 si no.
- Una palabra se domina al acertarla. Una palabra fallada o saltada vuelve a la
  cola. Saltar no quita vida, pero cuenta como intento.
- La lección termina al dominar todas las palabras (completada) o al quedarse sin
  vidas (no completada).
- Si a una lección le faltan palabras para armar 4 opciones, se completan con
  palabras de otras lecciones.
- Se puede jugar con teclado (1 a 4, Enter para seguir).

**Resultado.** Puntaje, si se completó, palabras por repasar, y botones para
repetir o pasar a la siguiente lección.

**Progreso.** En `localStorage`: por lección, completada y mejor puntaje. Un botón
lo borra, con confirmación. Si el navegador bloquea el almacenamiento o los datos
están dañados, la app funciona igual, sin avance guardado.

**Diseño.** Oscuro, profesional, primero para celular, con detalles inspirados en
los textiles mayas.

## Vocabulario

Cada palabra se compara con al menos una fuente de k'iche' (no de otro idioma
maya). Cada entrada guarda su fuente. Los cambios se listan en
`docs/vocabulario.md`. Las palabras sin confirmar salen de la app.

## Python

Los archivos de la versión anterior se quitan solo cuando se apruebe la nueva.
Quedan en el historial de git.
