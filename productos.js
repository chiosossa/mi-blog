/* =====================================================================
   TUS PRODUCTOS DIGITALES  —  este es el único archivo que necesitas editar
   =====================================================================

   Para cada producto:
     precio: 0       → GRATIS. Se muestra "Descargar gratis" y se descarga
                       el archivo que está en la carpeta /descargas.
     precio: 9.99    → DE PAGO. Se muestra "Comprar" y el botón lleva a
                       "enlacePago" (Gumroad, Hotmart, Stripe, Mercado Pago,
                       Payhip, Lemon Squeezy...). Esa plataforma cobra y
                       entrega el archivo al comprador.

   ⚠️  MUY IMPORTANTE al pasar un producto de gratis a de pago:
       BORRA su archivo de la carpeta /descargas. Si lo dejas ahí,
       cualquiera que tenga el enlace antiguo podría seguir bajándolo.
       (Sube el archivo a tu plataforma de pago en su lugar.)
   ===================================================================== */

const MONEDA = "USD";   // cambia a "EUR", "MXN", "ARS", "COP"...

const PRODUCTOS = [
  {
    id: "planner-2027",
    titulo: "Planner digital 2027",
    descripcion: "Agenda imprimible con vista anual, mensual y semanal. 52 páginas en PDF.",
    imagen: "img/planner.svg",
    precio: 0,
    archivo: "descargas/planner-2027.pdf",
    enlacePago: ""
  },
  {
    id: "guia-redes",
    titulo: "Guía: 30 ideas de contenido",
    descripcion: "Un mes completo de publicaciones para redes sociales, con plantillas.",
    imagen: "img/guia.svg",
    precio: 0,
    archivo: "descargas/guia-30-ideas.pdf",
    enlacePago: ""
  },
  {
    id: "pack-plantillas",
    titulo: "Pack de plantillas Canva",
    descripcion: "20 plantillas editables para posts, historias y portadas.",
    imagen: "img/plantillas.svg",
    precio: 12,
    archivo: "",   // vacío: ya no se descarga desde aquí
    enlacePago: "https://tu-tienda.gumroad.com/l/plantillas"   // ← pon tu enlace real
  }
];
