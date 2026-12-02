// No necesitas tocar este archivo.

function formatoPrecio(p) {
  try {
    return new Intl.NumberFormat("es-GT", { style: "currency", currency: MONEDA }).format(p);
  } catch (e) { return p + " " + MONEDA; }
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function tarjetaProducto(p) {
  const gratis = !p.precio || p.precio <= 0;
  let boton;
  if (gratis && p.archivo) {
    boton = `<a class="btn btn-gratis" href="${esc(p.archivo)}" download>Descargar gratis</a>`;
  } else if (!gratis && p.enlacePago) {
    boton = `<a class="btn btn-pago" href="${esc(p.enlacePago)}" target="_blank" rel="noopener">Comprar · ${formatoPrecio(p.precio)}</a>`;
  } else if (!gratis) {
    boton = `<button class="btn btn-pago" onclick="abrirPago('${esc(p.id)}')">Comprar · ${formatoPrecio(p.precio)}</button>`;
  } else {
    boton = `<span class="btn btn-off">Próximamente</span>`;
  }
  return `
    <article class="producto" id="${esc(p.id)}">
      ${p.imagen ? `<img src="${esc(p.imagen)}" alt="">` : ""}
      <div class="producto-cuerpo">
        <span class="etiqueta ${gratis ? "etq-gratis" : "etq-pago"}">${gratis ? "Gratis" : formatoPrecio(p.precio)}</span>
        <h3>${esc(p.titulo)}</h3>
        <p>${esc(p.descripcion)}</p>
        ${boton}
      </div>
    </article>`;
}

function abrirPago(id) {
  const p = PRODUCTOS.find(x => x.id === id);
  if (!p) return;
  const msg = `Hola! Acabo de pagar "${p.titulo}" (${formatoPrecio(p.precio)}). Te envío el comprobante.`;
  let contacto = "";
  if (PAGO.instagram) contacto += `<a class="btn btn-instagram" target="_blank" rel="noopener" href="https://ig.me/m/${encodeURIComponent(PAGO.instagram.replace(/^@/, ""))}">Enviar comprobante por Instagram</a><p class="nota">Mándame la foto del comprobante y el nombre del producto: <strong>${esc(p.titulo)}</strong></p>`;
  if (PAGO.whatsapp) contacto += `<a class="btn btn-whatsapp" target="_blank" rel="noopener" href="https://wa.me/${esc(PAGO.whatsapp)}?text=${encodeURIComponent(msg)}">Enviar comprobante por WhatsApp</a>`;
  if (PAGO.correo) contacto += `<a class="btn btn-correo" href="mailto:${esc(PAGO.correo)}?subject=${encodeURIComponent("Comprobante: " + p.titulo)}&body=${encodeURIComponent(msg)}">Enviar comprobante por correo</a>`;

  let caja = document.getElementById("modal-pago");
  if (!caja) {
    caja = document.createElement("div");
    caja.id = "modal-pago";
    caja.className = "modal";
    caja.addEventListener("click", e => { if (e.target === caja) cerrarPago(); });
    document.body.appendChild(caja);
  }
  const metodos = PAGO.metodos || [];
  const pestanas = metodos.length > 1
    ? `<div class="pestanas" role="tablist">${metodos.map((m, i) =>
        `<button role="tab" class="pestana${i === 0 ? " activa" : ""}" onclick="elegirMetodo(${i})">${esc(m.nombre)}</button>`).join("")}</div>`
    : "";
  const paneles = metodos.map((m, i) => `
      <div class="panel-metodo" data-i="${i}" ${i === 0 ? "" : "hidden"}>
        ${m.qr ? `<img class="qr" src="${esc(m.qr)}" alt="Código QR para pagar con ${esc(m.nombre)}">` : ""}
        ${m.enlace ? `<a class="btn btn-banco" href="${esc(m.enlace)}" target="_blank" rel="noopener">${esc(m.textoBoton || "Pagar")}</a>` : ""}
        ${m.detalle ? `<p class="nota">${esc(m.detalle)}</p>` : ""}
      </div>`).join("");
  caja.innerHTML = `
    <div class="modal-caja" role="dialog" aria-modal="true">
      <button class="cerrar" onclick="cerrarPago()" aria-label="Cerrar">×</button>
      <p class="modal-producto">${esc(p.titulo)}</p>
      <p class="modal-precio">${formatoPrecio(p.precio)}</p>
      ${metodos.length > 1 ? `<p class="elige">Elige cómo pagar:</p>` : ""}
      ${pestanas}
      ${paneles}
      <p class="nota">En el celular, toca el botón. En computadora, escanea el QR.</p>
      <ol class="pasos">
        <li>Paga <strong>${formatoPrecio(p.precio)}</strong>.</li>
        <li>Envíame el comprobante.</li>
        <li>Recibes tu producto.</li>
      </ol>
      ${PAGO.instrucciones ? `<p class="nota">${esc(PAGO.instrucciones)}</p>` : ""}
      ${contacto}
    </div>`;
  caja.classList.add("abierto");
  document.body.style.overflow = "hidden";
}

function elegirMetodo(i) {
  document.querySelectorAll("#modal-pago .pestana").forEach((t, j) => t.classList.toggle("activa", j === i));
  document.querySelectorAll("#modal-pago .panel-metodo").forEach((pn, j) => pn.hidden = j !== i);
}

function cerrarPago() {
  const caja = document.getElementById("modal-pago");
  if (caja) caja.classList.remove("abierto");
  document.body.style.overflow = "";
}
document.addEventListener("keydown", e => { if (e.key === "Escape") cerrarPago(); });

function textoAHtml(txt) {
  const inline = s => esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
  return txt.trim().split(/\n\s*\n/).map(bloque => {
    bloque = bloque.trim();
    const m = bloque.match(/^\[\[producto:([\w-]+)\]\]$/);
    if (m) {
      const p = PRODUCTOS.find(x => x.id === m[1]);
      return p ? `<div class="productos productos-uno">${tarjetaProducto(p)}</div>` : "";
    }
    if (bloque.startsWith("## ")) return `<h2>${inline(bloque.slice(3))}</h2>`;
    return `<p>${inline(bloque).replace(/\n/g, "<br>")}</p>`;
  }).join("\n");
}

function fechaBonita(f) {
  return new Date(f + "T12:00:00").toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });
}

function pintarInicio() {
  document.getElementById("lista-articulos").innerHTML = ARTICULOS.map(a => `
    <a class="tarjeta-articulo" href="articulo.html?a=${encodeURIComponent(a.slug)}">
      <time>${fechaBonita(a.fecha)}</time>
      <h3>${esc(a.titulo)}</h3>
      <p>${esc(a.resumen)}</p>
      <span class="leer">Leer más →</span>
    </a>`).join("");
  document.getElementById("lista-productos").innerHTML = PRODUCTOS.map(tarjetaProducto).join("");
}

function pintarArticulo() {
  const slug = new URLSearchParams(location.search).get("a");
  const a = ARTICULOS.find(x => x.slug === slug);
  const cont = document.getElementById("articulo");
  if (!a) { cont.innerHTML = "<h1>Artículo no encontrado</h1><p><a href='index.html'>Volver al inicio</a></p>"; return; }
  document.title = a.titulo + " · " + document.title;
  cont.innerHTML = `<time>${fechaBonita(a.fecha)}</time><h1>${esc(a.titulo)}</h1>${textoAHtml(a.contenido)}`;
}
