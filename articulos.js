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
    slug: "a-donde-se-va-mi-dinero",
    titulo: "¿A dónde se va mi dinero? 3 pasos para descubrirlo",
    fecha: "2026-12-01",
    resumen: "Si llegas a fin de mes sin saber en qué se te fue el sueldo, esto es para ti.",
    contenido: `
Llega el día 20 y la cuenta ya está temblando. No compraste nada grande… ¿entonces? Casi siempre la respuesta está en los gastos pequeños que no anotamos.

## 1. Anota TODO durante un mes

El cafecito, el parqueo, las uñas, la refacción de los niños. Lo pequeño suma, y mucho.

## 2. Agrupa tus gastos por rubro

Súper, carro, colegiaturas, belleza, ropa… Cuando ves los totales por rubro, de pronto todo tiene sentido.

## 3. Ponle un límite a cada rubro

No se trata de dejar de darte gustos, sino de decidir **cuánto** quieres gastar en ellos.

Para hacerlo fácil diseñé mi **Planner de Gastos**: un PDF lindo para imprimir y un Excel que hace las cuentas por ti.

[[producto:planner-de-gastos]]
`
  },
  {
    slug: "bienvenida",
    titulo: "Te doy la bienvenida a mi blog",
    fecha: "2026-11-20",
    resumen: "Por qué abrí este espacio y qué vas a encontrar aquí.",
    contenido: `
Hola, y gracias por pasar por aquí. Este es mi rincón para compartir lo que me gusta y lo que me ayuda a vivir más organizada.

Aquí hablamos de libros, de moda, de autoestima y de cosas de la vida. También vas a encontrar herramientas lindas para organizarte, como mi [Planner de Gastos](index.html#tienda).
`
  }
];
