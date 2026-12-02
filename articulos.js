/* =====================================================================
   TUS ARTÍCULOS DEL BLOG
   Para añadir uno: copia un bloque { ... }, cámbialo y ponlo arriba del todo
   (el primero de la lista es el más reciente).

   En "contenido" puedes escribir texto normal. Una línea vacía = párrafo nuevo.
   Trucos:  ## Subtítulo      **negrita**      [texto del enlace](https://...)
   Para mencionar un producto escribe:  [[producto:id-del-producto]]
   y aparecerá su tarjeta con el botón de descarga o compra.

   Para poner un VIDEO (en su propio párrafo):  [[video:ENLACE]]
     Sirve con enlaces de YouTube, Instagram (reels) y TikTok. Ejemplo:
     [[video:https://www.instagram.com/reel/ABC123/]]
   Para poner una FOTO (súbela a la carpeta img/):  [[imagen:img/mi-foto.jpg|Texto debajo de la foto]]
   ===================================================================== */

const ARTICULOS = [
  {
    slug: "por-que-llevar-un-diario-de-lectura",
    titulo: "¿Por qué llevar un diario de lectura si ya tengo Goodreads?",
    fecha: "2026-12-02",
    resumen: "Las apps guardan tus libros. Un diario de lectura guarda lo que sentiste leyéndolos.",
    contenido: `
Me pasa seguido: alguien me pregunta "¿de qué trataba ese libro que te encantó?" y me quedo en blanco. Sé que lo amé, sé que lloré… pero ¿por qué? ¿Qué frase me marcó? ¿Qué personaje no me dejaba dormir?

Por eso empecé a llevar un diario de lectura.

## Las apps cuentan libros. Un diario cuenta historias.

Goodreads y Fable están bien para registrar lo que lees. Pero un diario es otra cosa: es tu espacio para escribir lo que pensaste, pegar la portada, subrayar tu frase favorita y calificar cuánto te enamoraste, cuánto lloraste y qué tan picante estuvo. 🌶️

## Leer también se disfruta despacio

Escribir sobre un libro te hace recordarlo mejor. Y hay algo muy bonito en abrir tu diario a fin de año y ver todo lo que viviste página a página.

## 5 ideas para empezar tu diario de lectura

**1. Colorea un lomo por cada libro que termines.** Ver tu librero llenarse es la mejor motivación.

**2. Escribe tu reseña apenas cierres el libro.** Aunque sean tres líneas: lo que sentiste se olvida rápido.

**3. Guarda tus frases favoritas.** Con el número de página, para volver a ellas.

**4. Ponte retos divertidos.** Un libro de autora latinoamericana, uno con portada amarilla, uno que lleve años en tu TBR…

**5. Haz tu wrap up del año.** Tu top 3, la decepción del año y el libro que más te hizo llorar.

## Mi Book Tracker

Diseñé un Book Tracker con todo esto y más: tu librero para colorear, un Bingo Lector con 25 retos, hojas de reseña con estrellas ⭐, corazones ♡, lágrimas 💧 y chiles 🌶️, tus personajes favoritos, tus sagas y tu wrap up del año. Lo puedes imprimir o usar en tu tablet.

[[producto:book-tracker]]

¿Y tú? ¿Llevas registro de tus lecturas o eres de las que confía en su memoria? Cuéntame en Instagram: **@theplottyworks** 📚
`
  },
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
