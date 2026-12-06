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
    id: "planner-de-gastos",
    titulo: "Planner de Gastos · PDF + Excel",
    descripcion: "Organiza tu dinero día a día, semana a semana y mes a mes. PDF de 15 páginas para imprimir o usar en tablet, más una plantilla de Excel que calcula todo sola. Incluye rubros de belleza, ropa, colegiaturas, carro, súper y más.",
    imagen: "img/planner-de-gastos.jpg",
    precio: 49,
    archivo: "",     // vacío: el archivo NO está en el blog; lo envías tú al recibir el pago
    enlacePago: ""   // vacío = se paga con Fri o Banco Industrial (datos de PAGO, arriba)
  },
  {
    id: "book-tracker",
    titulo: "Book Tracker · Mi diario de lectura",
    descripcion: "Para lectoras que aman llevar el control de sus libros. PDF de 15 páginas para imprimir o usar en tablet: colorea tu librero, juega el bingo lector, escribe tus reseñas con estrellas, corazones y lágrimas, guarda tus frases favoritas y arma tu wrap up del año.",
    imagen: "img/book-tracker.jpg",
    precio: 39,
    archivo: "",     // vacío: el archivo NO está en el blog; lo envías tú al recibir el pago
    enlacePago: ""
  },
  {
    id: "plotty-closet",
    oculto: true,    // true = no aparece en la tienda. Cámbialo a false para mostrarlo.
    titulo: "Plotty Closet · App para combinar tu ropa",
    descripcion: "Toma fotos de tus prendas y la app arma tus looks según el círculo cromático: minimalista, clash, complementario, monocromático y más. Funciona en tu celular, sin descargar nada. Pruébala gratis con 12 prendas e instálala en tu pantalla de inicio para tenerla siempre a mano. Con tu compra recibes un código para usar prendas ilimitadas, guardar tus looks favoritos, planear tu semana y hacer tu test de colorimetría: descubre tu estación y qué colores te favorecen.",
    imagen: "img/plotty-closet.jpg",
    precio: 49,          // precio de lanzamiento
    precioNormal: 69,    // aparece tachado durante el lanzamiento
    promoHasta: "2026-12-31",   // desde el día siguiente, la tienda cobra solo el precio normal
    archivo: "",     // no hay archivo: al recibir el pago envías un código de tu lista privada
    enlacePago: "",  // vacío = se paga con Fri o Banco Industrial (datos de PAGO, arriba)
    enlacePrueba: "plotty-closet/"   // botón "Probar gratis" que abre la app
  }
];
