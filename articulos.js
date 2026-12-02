/* =====================================================================
   TUS ARTÍCULOS DEL BLOG
   Para añadir uno: copia un bloque { ... }, cámbialo y ponlo arriba del todo
   (el primero de la lista es el más reciente).

   En "contenido" puedes escribir texto normal. Una línea vacía = párrafo nuevo.
   Trucos:  ## Subtítulo      **negrita**      [texto del enlace](https://...)
   Para mencionar un producto escribe:  [[producto:id-del-producto]]
   y aparecerá su tarjeta con el botón de descarga o compra.
   ===================================================================== */

const ARTICULOS = [
  {
    slug: "organiza-tu-2027",
    titulo: "Cómo organizar tu 2027 sin agobiarte",
    fecha: "2026-12-01",
    resumen: "Mi método de tres pasos para planificar el año, y un planner gratis para empezar hoy.",
    contenido: `
Planificar el año no tiene por qué ser una tarea enorme. Yo lo hago en tres pasos y en menos de una tarde.

## 1. Mira hacia atrás

Antes de pensar en metas nuevas, escribe qué funcionó este año y qué no.

## 2. Elige solo tres prioridades

Más de tres y ninguna avanza. **Tres es el número mágico.**

## 3. Bájalo al calendario

Una meta sin fecha es un deseo. Para eso preparé este planner, que puedes descargar gratis:

[[producto:planner-2027]]
`
  },
  {
    slug: "bienvenida",
    titulo: "Te doy la bienvenida a mi blog",
    fecha: "2026-11-20",
    resumen: "Por qué abrí este espacio y qué vas a encontrar aquí.",
    contenido: `
Hola, y gracias por pasar por aquí. En este blog comparto ideas, recursos y productos digitales para ayudarte a crear y organizarte mejor.

Muchos de ellos los puedes descargar gratis. Échale un vistazo a la [tienda](index.html#tienda).
`
  }
];
