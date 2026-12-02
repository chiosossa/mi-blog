// No necesitas tocar este archivo.

function formatoPrecio(p) {
  try {
    return new Intl.NumberFormat("es", { style: "currency", currency: MONEDA }).format(p);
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
  } else {
    boton = `<span class="btn btn-off">Próximamente</span>`;
  }
  return `
    <article class="producto">
      ${p.imagen ? `<img src="${esc(p.imagen)}" alt="">` : ""}
      <div class="producto-cuerpo">
        <span class="etiqueta ${gratis ? "etq-gratis" : "etq-pago"}">${gratis ? "Gratis" : formatoPrecio(p.precio)}</span>
        <h3>${esc(p.titulo)}</h3>
        <p>${esc(p.descripcion)}</p>
        ${boton}
      </div>
    </article>`;
}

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
