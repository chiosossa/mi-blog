/* =====================================================================
   TUS PRODUCTOS DIGITALES  —  este es el único archivo que necesitas editar
   =====================================================================

   Para cada producto:
     precio: 0       → GRATIS. Se muestra "Descargar gratis" y se descarga
                       el archivo que está en la carpeta /descargas.
     precio: 9.99    → DE PAGO. Se muestra "Comprar":
                       · con enlacePago vacío "" → se abre una ventana con tu QR
                         y datos bancarios (ver PAGO, abajo). El cliente te envía
                         el comprobante y tú le mandas el archivo.
                       · con enlacePago (Gumroad, Hotmart, Mercado Pago...) → lleva
                         a esa plataforma, que cobra y entrega sola.

   ⚠️  Tu repositorio de GitHub es PÚBLICO: NUNCA subas aquí los archivos
       de pago. Guárdalos en tu teléfono / Google Drive y envíalos tú.

   ⚠️  MUY IMPORTANTE al pasar un producto de gratis a de pago:
       BORRA su archivo de la carpeta /descargas. Si lo dejas ahí,
       cualquiera que tenga el enlace antiguo podría seguir bajándolo.
       (Sube el archivo a tu plataforma de pago en su lugar.)
   ===================================================================== */

const MONEDA = "GTQ";   // cambia a "EUR", "MXN", "ARS", "COP", "CLP", "PEN", "BOB"...

/* ---------- TUS FORMAS DE PAGO (billetera / banco / QR) ----------
   Se muestran cuando alguien pulsa "Comprar" en un producto que NO tiene enlacePago.
   Puedes tener una o varias formas de pago: el cliente elige con pestañas.
   - qr: imagen en la carpeta /img.     - enlace: tu enlace de cobro.
   - instagram: tu usuario sin @. Abre un mensaje directo contigo.
   Deja vacío ("") lo que no quieras mostrar. */
const PAGO = {
  metodos: [
    {
      nombre: "Fri",
      qr: "img/qr-fri.svg",
      enlace: "https://links.app.soyfri.com/7HuTWsFZmp4XbDVwovHpzm",
      textoBoton: "Pagar con Fri",
      detalle: "Billetera digital. Funciona con varios bancos de Guatemala."
    },
    {
      nombre: "Banco Industrial",
      qr: "img/qr-bi.svg",
      enlace: "https://belappgt.bi.com.gt/qr?type=tm&qrdata=524dd90c4b66ef799d78e357626c640f",
      textoBoton: "Pagar con Bi en Línea",
      detalle: "Transferencia a cuenta monetaria en quetzales."
    }
  ],
  instagram: "theplottyworks",   // tu usuario de Instagram, sin @
  whatsapp: "",                  // vacío = no se muestra
  correo: "",
  instrucciones: "Haz el pago y envíame el comprobante por mensaje directo en Instagram."
};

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
    archivo: "",     // vacío: ya no se descarga desde aquí
    enlacePago: ""   // vacío = se paga con tu QR / depósito (datos de PAGO, arriba)
  }
];
